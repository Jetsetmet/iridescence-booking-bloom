import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "crypto";
import { bookingName } from "@/lib/stripe-bookings";
import { voucherDownloadUrl, voucherId } from "@/lib/voucher";
import type { PaymentEmail } from "@/lib/payment-email-store.server";

/** Met's inbox — receives a copy of every customer booking confirmation. */
const OWNER_COPY_EMAIL = "met@iridescencehealing.com";
/** Where the plain "a payment came in" notice goes. */
const OWNER_NOTICE_EMAIL = "info@iridescencehealing.com";

/**
 * Stripe webhook endpoint for paid event bookings.
 *
 * After a customer completes a Stripe Payment Link for an event, this endpoint
 * receives the `checkout.session.completed` event and sends an owner notification
 * to info@iridescencehealing.com.
 *
 * To use it:
 * 1. In your Stripe dashboard, add a webhook endpoint pointing to the
 *    published/live URL: https://iridescence-booking-bloom.lovable.app/api/public/stripe/webhook
 * 2. Select the event "checkout.session.completed".
 * 3. Copy the webhook signing secret and add it as a project secret named
 *    STRIPE_WEBHOOK_SECRET.
 */
export const Route = createFileRoute("/api/public/stripe/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["STRIPE_WEBHOOK_SECRET"];
        const body = await request.text();

        if (!secret) {
          console.error("stripe webhook: STRIPE_WEBHOOK_SECRET is not configured");
          return new Response("Webhook secret not configured", { status: 500 });
        }

        const signature = request.headers.get("stripe-signature");
        if (!signature) {
          return new Response("Missing signature", { status: 401 });
        }

        const isValid = verifyStripeSignature({
          body,
          signature,
          secret,
        });
        if (!isValid) {
          return new Response("Invalid signature", { status: 401 });
        }

        let event: any;
        try {
          event = JSON.parse(body);
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }

        // Card payments arrive as "completed"; delayed methods (bank debits)
        // arrive unpaid first and are confirmed by "async_payment_succeeded".
        const session = event.data?.object ?? {};
        const isPaidCheckout =
          (event.type === "checkout.session.completed" &&
            session.payment_status !== "unpaid") ||
          event.type === "checkout.session.async_payment_succeeded";

        if (isPaidCheckout) {
          const customer = session.customer_details ?? {};
          const amount = session.amount_total ?? 0;
          const currency = session.currency ?? "usd";
          const paymentStatus = session.payment_status ?? "paid";

          // Name what was booked from the payment link it was paid through.
          let eventName = bookingName(session);

          // A gift voucher checkout carries the voucher id as its reference.
          // Unlock it before emailing; if that fails, Stripe retries the notice.
          let voucherData: Record<string, string> = {};
          let voucherBuyerEmail = "";
          const reference = voucherId.safeParse(session.client_reference_id);
          if (reference.success) {
            try {
              const { markVoucherPaid } = await import("@/lib/vouchers.server");
              const result = await markVoucherPaid(reference.data, {
                amount,
                currency,
                sessionId: session.id ?? "",
              });
              if (result) {
                const v = result.voucher;
                eventName = `${v.duration}-minute gift voucher${v.recipient_name ? ` for ${v.recipient_name}` : ""}`;
                voucherBuyerEmail = v.purchaser_email;
                voucherData = {
                  voucher_url: voucherDownloadUrl(v.id),
                  voucher_code: v.code,
                };
              }
            } catch (err) {
              console.error("stripe webhook: failed to unlock gift voucher", err);
              return new Response("Voucher update failed", { status: 500 });
            }
          }

          const customerEmail: string =
            customer.email ?? session.customer_email ?? voucherBuyerEmail;
          const confirmation = {
            customer_name: customer.name ?? "",
            amount_total: amount,
            currency,
            event_name: eventName,
            ...voucherData,
          };

          // The emails this payment owes. They are recorded against the payment,
          // so a repeated notice sends only the ones still missing.
          const emails: PaymentEmail[] = [
            {
              kind: "owner-notice",
              templateName: "stripe-payment-notification",
              recipient: OWNER_NOTICE_EMAIL,
              templateData: {
                customer_email: customerEmail,
                customer_name: customer.name ?? "",
                amount_total: amount,
                currency,
                event_name: voucherData["voucher_code"]
                  ? `${eventName} (voucher no. ${voucherData["voucher_code"]})`
                  : eventName,
                payment_status: paymentStatus,
              },
            },
            // The customer's booking confirmation with the amount paid.
            ...(customerEmail
              ? [{
                  kind: "customer",
                  templateName: "booking-confirmation",
                  recipient: customerEmail,
                  templateData: confirmation,
                }]
              : []),
            // Met's copy of the same confirmation.
            {
              kind: "owner-copy",
              templateName: "booking-confirmation",
              recipient: OWNER_COPY_EMAIL,
              templateData: { ...confirmation, customer_email: customerEmail, copy_for_owner: true },
            },
          ];

          const paymentRef: unknown = session.id ?? event.id;
          if (typeof paymentRef !== "string" || !paymentRef) {
            return new Response("Missing payment reference", { status: 400 });
          }

          // Anything but a clean result makes Stripe repeat the notice later,
          // which retries only the emails that have not been queued yet.
          try {
            const { deliverPaymentEmails } = await import("@/lib/payment-emails.server");
            if (!(await deliverPaymentEmails(paymentRef, emails))) {
              console.error("stripe webhook: confirmation emails still owed", { paymentRef });
              return new Response("Confirmation emails not queued yet", { status: 500 });
            }
          } catch (err) {
            console.error("stripe webhook: failed to queue confirmation emails", err);
            return new Response("Confirmation emails not queued yet", { status: 500 });
          }
        }

        return new Response("ok", { status: 200 });
      },
    },
  },
});

function verifyStripeSignature({
  body,
  signature,
  secret,
}: {
  body: string;
  signature: string;
  secret: string;
}): boolean {
  const parts = signature.split(",").reduce((acc, part) => {
    const [key, value] = part.split("=");
    if (key && value) acc[key.trim()] = value.trim();
    return acc;
  }, {} as Record<string, string>);

  const timestamp = parts.t;
  const expectedSignature = parts.v1;
  if (!timestamp || !expectedSignature) return false;

  const signedPayload = `${timestamp}.${body}`;
  const expected = createHmac("sha256", secret)
    .update(signedPayload)
    .digest("hex");

  if (expected.length !== expectedSignature.length) return false;
  return timingSafeEqual(Buffer.from(expected), Buffer.from(expectedSignature));
}
