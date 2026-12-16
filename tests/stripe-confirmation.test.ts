import { createHmac } from "crypto";
import { readdirSync, readFileSync } from "fs";
import { createElement } from "react";
import { MEDITATION_EMBED_URL, MEDITATION_VIDEO_ID, MEDITATION_WATCH_URL } from "../src/lib/meditation";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { STRIPE_PRODUCTS, UNKNOWN_BOOKING, bookingName } from "../src/lib/stripe-bookings";

const fakes = await vi.hoisted(async () => (await import("./payment-email-fakes")).paymentEmailFakes());
vi.mock("@/lib/payment-email-store.server", () => fakes.store);
vi.mock("@/lib/email/enqueue-notification.server", () => ({ enqueueNotification: fakes.enqueueNotification }));
// Each queued email as [template, data, recipient, messageId].
const notifyOwner = fakes.enqueueNotification;

const SECRET = "whsec_test";

async function post(event: unknown) {
  process.env["STRIPE_WEBHOOK_SECRET"] = SECRET;
  const { Route } = await import("../src/routes/api/public/stripe/webhook");
  const body = JSON.stringify(event);
  const t = Math.floor(Date.now() / 1000);
  const v1 = createHmac("sha256", SECRET).update(`${t}.${body}`).digest("hex");
  const handler = (Route.options as any).server.handlers.POST;
  return handler({
    request: new Request("https://x.test/api/public/stripe/webhook", {
      method: "POST",
      body,
      headers: { "stripe-signature": `t=${t},v1=${v1}` },
    }),
  }) as Promise<Response>;
}

let sessions = 0;
const session = (extra: Record<string, unknown> = {}) => ({
  id: `cs_test_${++sessions}`,
  amount_total: 50000,
  currency: "usd",
  payment_status: "paid",
  customer_details: { email: "guest@example.com", name: "Guest Person" },
  ...extra,
});

describe("Stripe payment confirmations", () => {
  beforeEach(() => fakes.reset());

  it("emails the customer a confirmation and sends Met a copy for every paid checkout", async () => {
    const res = await post({ type: "checkout.session.completed", data: { object: session() } });
    expect(res.status).toBe(200);
    const confirmations = notifyOwner.mock.calls.filter((c: any[]) => c[0] === "booking-confirmation");
    expect(confirmations.map((c: any[]) => c[2])).toEqual([
      "guest@example.com",
      "met@iridescencehealing.com",
    ]);
    expect((confirmations[0] as any[])[1].amount_total).toBe(50000);
    expect((confirmations[1] as any[])[1].copy_for_owner).toBe(true);
  });

  it("confirms delayed payments once they succeed, not while unpaid", async () => {
    await post({ type: "checkout.session.completed", data: { object: session({ payment_status: "unpaid" }) } });
    expect(notifyOwner).not.toHaveBeenCalled();
    await post({ type: "checkout.session.async_payment_succeeded", data: { object: session() } });
    expect(notifyOwner.mock.calls.filter((c: any[]) => c[0] === "booking-confirmation")).toHaveLength(2);
  });

  it("names what was booked from the payment link, e.g. the Alaçatı deposit", async () => {
    await post({
      type: "checkout.session.completed",
      data: { object: session({ payment_link: "plink_1UWhAeLbf1OHiEbM6nizl54v", client_reference_id: null }) },
    });
    for (const call of notifyOwner.mock.calls as any[][]) {
      expect(call[1].event_name).toContain("Deposit for Alaçatı Retreat");
    }
    expect(notifyOwner).toHaveBeenCalledTimes(3);
  });

  it("keeps retrying a confirmation that failed to queue, without repeating the ones that went out", async () => {
    const paid = { type: "checkout.session.completed", data: { object: session() } };
    // The customer's confirmation fails to queue; the two emails to Met go through.
    fakes.enqueueNotification.mockImplementation(async (_t, _d, recipient) => recipient !== "guest@example.com");
    const first = await post(paid);
    expect(first.status).toBe(500); // Stripe will repeat the notice

    fakes.enqueueNotification.mockClear();
    fakes.enqueueNotification.mockResolvedValue(true);
    const retry = await post(paid);
    expect(retry.status).toBe(200);
    expect(fakes.enqueueNotification.mock.calls.map((c) => c[2])).toEqual(["guest@example.com"]);

    fakes.enqueueNotification.mockClear();
    const repeat = await post(paid);
    expect(repeat.status).toBe(200);
    expect(fakes.enqueueNotification).not.toHaveBeenCalled();
  });
});

describe("checkout buttons and confirmation emails share one list", () => {
  it("names the booking for every checkout link the site offers", () => {
    const products = Object.values(STRIPE_PRODUCTS);
    expect(new Set(products.map((p) => p.paymentLinkId)).size).toBe(products.length);
    for (const p of products) {
      expect(p.url).toMatch(/^https:\/\/buy\.stripe\.com\//);
      expect(bookingName({ payment_link: p.paymentLinkId })).toBe(p.name);
      expect(p.name).not.toBe(UNKNOWN_BOOKING);
    }
  });

  it("has no checkout link on the site outside that list", () => {
    const stray = sourceFiles().filter(
      (f) => !f.endsWith("src/lib/stripe-bookings.ts") && readFileSync(f, "utf8").includes("buy.stripe.com"),
    );
    expect(stray).toEqual([]);
  });
});

describe("the free meditation is the same everywhere", () => {
  it("is linked only from the one shared definition", () => {
    const stray = sourceFiles().filter(
      (f) => !f.endsWith("src/lib/meditation.ts") && readFileSync(f, "utf8").includes(MEDITATION_VIDEO_ID),
    );
    expect(stray).toEqual([]);
  });

  it("sends 'Begin the practice' to the video both signup forms play", async () => {
    const { render } = await import("@react-email/components");
    const { template } = await import("../src/lib/email-templates/lead-magnet");
    const html = await render(createElement(template.component, { name: "Aurora" }));
    expect(html).toContain(`href="${MEDITATION_WATCH_URL}"`);
    expect(MEDITATION_EMBED_URL).toContain(MEDITATION_VIDEO_ID);
    expect(MEDITATION_WATCH_URL).toContain(MEDITATION_VIDEO_ID);
    for (const file of ["HeartOpeningFunnel.tsx", "LeadMagnetPopup.tsx"]) {
      expect(readFileSync(`src/components/site/${file}`, "utf8")).toContain("src={MEDITATION_EMBED_URL}");
    }
  });
});

function sourceFiles(dir = "src"): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}/${entry.name}`;
    return entry.isDirectory() ? sourceFiles(path) : /\.(ts|tsx)$/.test(entry.name) ? [path] : [];
  });
}
