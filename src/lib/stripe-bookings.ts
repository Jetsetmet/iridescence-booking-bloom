/**
 * What each Stripe Payment Link sells, keyed by the link id Stripe sends as
 * `session.payment_link`. Payment notices carry no item names, so this is how
 * confirmation emails say what was booked. Add a line for every new link.
 */
const BOOKING_NAMES: Record<string, string> = {
  plink_1UWhAeLbf1OHiEbM6nizl54v: "Deposit for Alaçatı Retreat — Whispers of the Ancient Shores, 1–7 June 2027",
  plink_1UHy7oLbf1OHiEbMXgn365zc: "Alaçatı Retreat — Whispers of the Ancient Shores, 1–7 June 2027 (shared room)",
  plink_1UHyITLbf1OHiEbM0NVtSoaK: "Alaçatı Retreat — Whispers of the Ancient Shores, 1–7 June 2027 (single room)",
  plink_1U3nCqLbf1OHiEbMqPjNB2Nl: "Resonance & Remembrance Retreat — Istanbul & Cappadocia",
  plink_1U0VnjLbf1OHiEbMNcRE5cy9: "Cacao + Heart Circle",
  plink_1U0VgNLbf1OHiEbMVxXouDBu: "Virtual “Open Your Heart” Breathwork Journey",
  plink_1Tind7Lbf1OHiEbM2BMCSrlf: "60-minute gift voucher",
  plink_1U3ntELbf1OHiEbMse14c1SD: "90-minute gift voucher",
};

export const UNKNOWN_BOOKING = "Your booking with Iridescence Healing";

/** Names what a paid Stripe checkout session was for. */
export function bookingName(session: {
  payment_link?: unknown;
  line_items?: { data?: Array<{ description?: string }> };
  metadata?: Record<string, string> | null;
}): string {
  const link = typeof session.payment_link === "string" ? session.payment_link : "";
  return (
    BOOKING_NAMES[link] ??
    session.line_items?.data?.[0]?.description ??
    session.metadata?.["event_name"] ??
    UNKNOWN_BOOKING
  );
}
