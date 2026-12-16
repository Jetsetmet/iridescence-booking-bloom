import { createClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/integrations/supabase/types";

/** One email owed for a payment. `kind` is stable per payment, e.g. "customer". */
export type PaymentEmail = {
  kind: string;
  templateName: string;
  recipient: string;
  templateData: Record<string, unknown>;
};
export type ClaimedPaymentEmail = PaymentEmail & { id: string; attempts: number };

/** A claim older than this is treated as abandoned and may be retried. */
const CLAIM_TIMEOUT_MS = 2 * 60 * 1000;

// payment_email_deliveries is private: only the service role reaches it.
function getClient() {
  const url = process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!url || !key) throw new Error("Payment email storage not configured");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Records the emails owed for a payment; ones already recorded are left as they are. */
export async function savePaymentEmails(paymentRef: string, emails: PaymentEmail[]): Promise<void> {
  const { error } = await getClient()
    .from("payment_email_deliveries")
    .upsert(
      emails.map((e) => ({
        payment_ref: paymentRef,
        kind: e.kind,
        template_name: e.templateName,
        recipient: e.recipient,
        template_data: e.templateData as NonNullable<Json>,
      })),
      { onConflict: "payment_ref,kind", ignoreDuplicates: true },
    );
  if (error) throw new Error(`savePaymentEmails failed: ${error.message}`);
}

/** Takes the emails for a payment that have not gone to the queue yet. */
export async function claimUnsentPaymentEmails(paymentRef: string): Promise<ClaimedPaymentEmail[]> {
  const stale = new Date(Date.now() - CLAIM_TIMEOUT_MS).toISOString();
  const { data, error } = await getClient()
    .from("payment_email_deliveries")
    .update({ claimed_at: new Date().toISOString() })
    .eq("payment_ref", paymentRef)
    .eq("status", "pending")
    .or(`claimed_at.is.null,claimed_at.lt.${stale}`)
    .select("*");
  if (error) throw new Error(`claimUnsentPaymentEmails failed: ${error.message}`);
  return (data ?? []).map((row) => ({
    id: row.id,
    attempts: row.attempts,
    kind: row.kind,
    templateName: row.template_name,
    recipient: row.recipient,
    templateData: (row.template_data ?? {}) as Record<string, unknown>,
  }));
}

/** Records the outcome of one attempt: queued for good, or released for the next retry. */
export async function finishPaymentEmail(email: ClaimedPaymentEmail, queued: boolean): Promise<void> {
  const { error } = await getClient()
    .from("payment_email_deliveries")
    .update(
      queued
        ? { status: "queued", queued_at: new Date().toISOString(), attempts: email.attempts + 1 }
        : { claimed_at: null, attempts: email.attempts + 1 },
    )
    .eq("id", email.id);
  if (error) throw new Error(`finishPaymentEmail failed: ${error.message}`);
}
