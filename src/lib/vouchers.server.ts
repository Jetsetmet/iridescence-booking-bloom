import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { VoucherInput } from "./voucher";

export type Voucher = Database["public"]["Tables"]["gift_vouchers"]["Row"];

// gift_vouchers and the voucher artwork are private: only the service role reaches them.
function getClient() {
  const url = process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!url || !key) throw new Error("Voucher storage not configured");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function newCode() {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return `IH-${Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("")}`;
}

export async function createVoucher(input: VoucherInput): Promise<string> {
  const { data, error } = await getClient()
    .from("gift_vouchers")
    .insert({
      code: newCode(),
      purchaser_name: input.purchaserName,
      purchaser_email: input.purchaserEmail,
      recipient_name: input.recipientName || null,
      duration: Number(input.duration),
    })
    .select("id")
    .single();
  if (error || !data) throw new Error(`createVoucher failed: ${error?.message ?? "no row"}`);
  return data.id;
}

export async function getVoucher(id: string): Promise<Voucher | null> {
  const { data, error } = await getClient().from("gift_vouchers").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`getVoucher failed: ${error.message}`);
  return data;
}

/**
 * Marks a voucher paid from a verified Stripe checkout.
 * `firstTime` is false when Stripe repeats a notice for an already-paid voucher.
 */
export async function markVoucherPaid(
  id: string,
  payment: { amount: number; currency: string; sessionId: string },
): Promise<{ voucher: Voucher; firstTime: boolean } | null> {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("gift_vouchers")
    .update({
      status: "paid",
      paid_at: new Date().toISOString(),
      amount_paid: payment.amount,
      currency: payment.currency,
      stripe_session_id: payment.sessionId,
    })
    .eq("id", id)
    .eq("status", "pending")
    .select("*")
    .maybeSingle();
  if (error) throw new Error(`markVoucherPaid failed: ${error.message}`);
  if (data) return { voucher: data, firstTime: true };
  const existing = await getVoucher(id);
  return existing ? { voucher: existing, firstTime: false } : null;
}

export async function downloadVoucherTemplate(duration: number): Promise<Blob> {
  const { data, error } = await getClient()
    .storage.from("voucher-templates")
    .download(`gift-certificate-${duration === 90 ? 90 : 60}.jpg`);
  if (error || !data) throw new Error(`voucher template download failed: ${error?.message ?? "empty"}`);
  return data;
}
