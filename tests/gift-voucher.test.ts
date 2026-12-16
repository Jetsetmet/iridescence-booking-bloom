import { createHmac } from "crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";

const ID = "3f0c2a52-6f0e-4f39-9a55-1f3d2a8f1c11";
const voucher = {
  id: ID,
  code: "IH-TESTCODE",
  purchaser_name: "Buyer",
  purchaser_email: "buyer@example.com",
  recipient_name: "Rosa",
  duration: 60,
  status: "pending",
};

const getVoucher = vi.fn();
const markVoucherPaid = vi.fn();
const downloadVoucherTemplate = vi.fn(async () => new Blob(["jpg"], { type: "image/jpeg" }));
vi.mock("@/lib/vouchers.server", () => ({ getVoucher, markVoucherPaid, downloadVoucherTemplate }));
const fakes = await vi.hoisted(async () => (await import("./payment-email-fakes")).paymentEmailFakes());
vi.mock("@/lib/payment-email-store.server", () => fakes.store);
vi.mock("@/lib/email/enqueue-notification.server", () => ({ enqueueNotification: fakes.enqueueNotification }));
// Each queued email as [template, data, recipient, messageId].
const notifyOwner = fakes.enqueueNotification;

async function template() {
  const { Route } = await import("../src/routes/api/public/vouchers/template");
  const handler = (Route.options as any).server.handlers.GET;
  return handler({
    request: new Request(`https://x.test/api/public/vouchers/template?id=${ID}`),
  }) as Promise<Response>;
}

async function stripe(event: unknown) {
  process.env["STRIPE_WEBHOOK_SECRET"] = "whsec_test";
  const { Route } = await import("../src/routes/api/public/stripe/webhook");
  const body = JSON.stringify(event);
  const t = Math.floor(Date.now() / 1000);
  const v1 = createHmac("sha256", "whsec_test").update(`${t}.${body}`).digest("hex");
  return (Route.options as any).server.handlers.POST({
    request: new Request("https://x.test/api/public/stripe/webhook", {
      method: "POST",
      body,
      headers: { "stripe-signature": `t=${t},v1=${v1}` },
    }),
  }) as Promise<Response>;
}

const paidCheckout = {
  type: "checkout.session.completed",
  data: {
    object: {
      id: "cs_1",
      amount_total: 12000,
      currency: "usd",
      payment_status: "paid",
      client_reference_id: ID,
      customer_details: { email: "buyer@example.com", name: "Buyer" },
    },
  },
};

describe("gift vouchers are downloadable only after payment", () => {
  beforeEach(() => {
    getVoucher.mockReset();
    markVoucherPaid.mockReset();
    downloadVoucherTemplate.mockClear();
    fakes.reset();
  });

  it("refuses the voucher artwork until Stripe has confirmed payment", async () => {
    getVoucher.mockResolvedValue(voucher);
    const res = await template();
    expect(res.status).toBe(402);
    expect(downloadVoucherTemplate).not.toHaveBeenCalled();
  });

  it("serves the voucher artwork once the voucher is paid", async () => {
    getVoucher.mockResolvedValue({ ...voucher, status: "paid" });
    const res = await template();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("image/jpeg");
  });

  it("unlocks the voucher on a paid Stripe checkout and emails the buyer the download link", async () => {
    markVoucherPaid.mockResolvedValue({ voucher: { ...voucher, status: "paid" } });
    const res = await stripe(paidCheckout);
    expect(res.status).toBe(200);
    expect(markVoucherPaid).toHaveBeenCalledWith(ID, { amount: 12000, currency: "usd", sessionId: "cs_1" });
    const [customer, ownerCopy] = notifyOwner.mock.calls.filter((c: any[]) => c[0] === "booking-confirmation") as any[][];
    expect(customer?.[2]).toBe("buyer@example.com");
    expect(customer?.[1].voucher_url).toContain(`/book?voucher=${ID}`);
    expect(customer?.[1].voucher_code).toBe("IH-TESTCODE");
    expect(ownerCopy?.[2]).toBe("met@iridescencehealing.com");
  });

  it("does not unlock on an unpaid checkout, and does not email twice when Stripe repeats a notice", async () => {
    await stripe({ ...paidCheckout, data: { object: { ...paidCheckout.data.object, payment_status: "unpaid" } } });
    expect(markVoucherPaid).not.toHaveBeenCalled();
    markVoucherPaid.mockResolvedValue({ voucher: { ...voucher, status: "paid" } });
    await stripe(paidCheckout);
    expect(notifyOwner).toHaveBeenCalledTimes(3);
    const res = await stripe(paidCheckout);
    expect(res.status).toBe(200);
    expect(notifyOwner).toHaveBeenCalledTimes(3);
  });

  it("still sends the download link when the voucher was unlocked but its email never queued", async () => {
    markVoucherPaid.mockResolvedValue({ voucher: { ...voucher, status: "paid" } });
    fakes.enqueueNotification.mockResolvedValue(false);
    expect((await stripe(paidCheckout)).status).toBe(500);

    // Stripe repeats the notice: the voucher is already paid, the email is still owed.
    fakes.enqueueNotification.mockClear();
    fakes.enqueueNotification.mockResolvedValue(true);
    expect((await stripe(paidCheckout)).status).toBe(200);
    const customer = notifyOwner.mock.calls.find((c) => c[2] === "buyer@example.com");
    expect(customer?.[1]["voucher_url"]).toContain(`/book?voucher=${ID}`);
    expect(notifyOwner).toHaveBeenCalledTimes(3);
  });
});
