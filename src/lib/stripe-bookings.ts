/**
 * Everything the site sells through Stripe, in one place: the public checkout
 * link a button opens, the internal id Stripe reports back for that link
 * (`session.payment_link`), and the wording the confirmation email uses.
 * Checkout buttons and the payment webhook both read from here, so a new
 * button cannot exist without its confirmation wording.
 */
type StripeProduct = {
  /** Public checkout link (https://buy.stripe.com/...). */
  url: string;
  /** Stripe's internal Payment Link id (plink_...). */
  paymentLinkId: string;
  /** What the confirmation email says was booked. */
  name: string;
};

export const STRIPE_PRODUCTS = {
  alacatiDeposit: {
    url: "https://buy.stripe.com/7sY7sM2FUflS9bgda71Jm0r",
    paymentLinkId: "plink_1UWhAeLbf1OHiEbM6nizl54v",
    name: "Deposit for Alaçatı Retreat — Whispers of the Ancient Shores, 1–7 June 2027",
  },
  alacatiSharedRoom: {
    url: "https://buy.stripe.com/14A5kE94ia1ydrwc631Jm0o",
    paymentLinkId: "plink_1UHy7oLbf1OHiEbMXgn365zc",
    name: "Alaçatı Retreat — Whispers of the Ancient Shores, 1–7 June 2027 (shared room)",
  },
  alacatiSingleRoom: {
    url: "https://buy.stripe.com/3cI3cwgwK1v2drw0nl1Jm0q",
    paymentLinkId: "plink_1UHyITLbf1OHiEbM0NVtSoaK",
    name: "Alaçatı Retreat — Whispers of the Ancient Shores, 1–7 June 2027 (single room)",
  },
  istanbulRetreat: {
    url: "https://buy.stripe.com/00w3cwdky7Tq1IOc631Jm0m",
    paymentLinkId: "plink_1U3nCqLbf1OHiEbMqPjNB2Nl",
    name: "Resonance & Remembrance Retreat — Istanbul & Cappadocia",
  },
  cacaoHeartCircle: {
    url: "https://buy.stripe.com/00w00kcgu7Tq1IO5HF1Jm0k",
    paymentLinkId: "plink_1U0VnjLbf1OHiEbMNcRE5cy9",
    name: "Cacao + Heart Circle",
  },
  breathworkJourney: {
    url: "https://buy.stripe.com/bJe9AU0xMc9G7388TR1Jm0j",
    paymentLinkId: "plink_1U0VgNLbf1OHiEbMVxXouDBu",
    name: "Virtual “Open Your Heart” Breathwork Journey",
  },
  fullMoonSoundBath: {
    url: "https://buy.stripe.com/00w6oI5S66Pm87c8TR1Jm0l",
    paymentLinkId: "plink_1U0Vp8Lbf1OHiEbMWQJ2K2Sf",
    name: "Full Moon Lunar Eclipse Sound Bath",
  },
  giftVoucher60: {
    url: "https://buy.stripe.com/cNieVegwKc9G4V09XV1Jm0i",
    paymentLinkId: "plink_1Tind7Lbf1OHiEbM2BMCSrlf",
    name: "60-minute gift voucher",
  },
  giftVoucher90: {
    url: "https://buy.stripe.com/00wfZi94i7Tqdrw1rp1Jm0n",
    paymentLinkId: "plink_1U3ntELbf1OHiEbMse14c1SD",
    name: "90-minute gift voucher",
  },
} as const satisfies Record<string, StripeProduct>;

export type StripeProductKey = keyof typeof STRIPE_PRODUCTS;

/** The checkout link a button opens for a product. */
export function checkoutUrl(product: StripeProductKey): string {
  return STRIPE_PRODUCTS[product].url;
}

export const UNKNOWN_BOOKING = "Your booking with Iridescence Healing";

/** Names what a paid Stripe checkout session was for. */
export function bookingName(session: {
  payment_link?: unknown;
  line_items?: { data?: Array<{ description?: string }> };
  metadata?: Record<string, string> | null;
}): string {
  const link = typeof session.payment_link === "string" ? session.payment_link : "";
  const product = Object.values(STRIPE_PRODUCTS).find((p) => p.paymentLinkId === link);
  return (
    product?.name ??
    session.line_items?.data?.[0]?.description ??
    session.metadata?.["event_name"] ??
    UNKNOWN_BOOKING
  );
}
