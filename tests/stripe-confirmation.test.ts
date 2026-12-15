import { createHmac } from "crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";

const notifyOwner = vi.fn(async () => {});
vi.mock("@/lib/email/notify-owner.server", () => ({ notifyOwner }));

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

const session = (extra: Record<string, unknown> = {}) => ({
  amount_total: 50000,
  currency: "usd",
  payment_status: "paid",
  customer_details: { email: "guest@example.com", name: "Guest Person" },
  ...extra,
});

describe("Stripe payment confirmations", () => {
  beforeEach(() => notifyOwner.mockClear());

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
});
