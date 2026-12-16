import { enqueueNotification } from "./email/enqueue-notification.server";
import {
  claimUnsentPaymentEmails,
  finishPaymentEmail,
  savePaymentEmails,
  type PaymentEmail,
} from "./payment-email-store.server";

/**
 * Queues every email owed for a payment exactly once. Safe to call again for the
 * same payment: emails already queued are skipped and only the missing ones are
 * retried. Returns false while any email is still owed, so the caller can ask
 * Stripe to repeat the payment notice.
 */
export async function deliverPaymentEmails(paymentRef: string, emails: PaymentEmail[]): Promise<boolean> {
  await savePaymentEmails(paymentRef, emails);
  let allQueued = true;
  for (const email of await claimUnsentPaymentEmails(paymentRef)) {
    // A stable id per payment and email lets the mail service drop an accidental repeat.
    const queued = await enqueueNotification(
      email.templateName,
      email.templateData,
      email.recipient,
      `stripe-${paymentRef}-${email.kind}`,
    ).catch(() => false);
    await finishPaymentEmail(email, queued);
    if (!queued) allQueued = false;
  }
  return allQueued;
}
