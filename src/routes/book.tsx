import { pageHead } from "@/lib/seo";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { z } from "zod";
import { submitBookingRequest } from "@/lib/funnel-api";
import { createVoucherRequest, deliverFile, fetchVoucherStatus, fetchVoucherTemplate, renderVoucher, type VoucherStatus } from "@/lib/voucher";
import { SQUARE_BOOKING_LINKS, SQUARE_URL } from "@/lib/booking";
import { Loader2, Check, Triangle, ChevronDown } from "lucide-react";
import { toast } from "sonner";

const offerings = ["The Resonance Reset", "Reiki & Sound", "Cacao Ceremony", "Breath & Yoga", "Couples Cacao", "Virtual Sessions", "Packages: 4 Sessions", "Group Sound Healing", "Mentoring", "Experience Design", "Retreat", "Not sure yet"];

const offeringAliases: Record<string, string> = {
  Reiki: "Reiki & Sound",
  "Sound Bath": "Reiki & Sound",
  Breathwork: "Breath & Yoga",
  Package: "Packages: 4 Sessions",
  "Four 60-min Sessions": "Packages: 4 Sessions",
  "Four 90-min Sessions": "Packages: 4 Sessions",
  "Custom Package": "Packages: 4 Sessions",
  "Couples Cacao Ceremony": "Couples Cacao",
  "Virtual Session": "Virtual Sessions",
  "Virtual Reiki": "Virtual Sessions",
  "Group Sound": "Group Sound Healing",
};

const searchSchema = z.object({
  offering: z.string().optional(),
  event: z.string().optional(),
  voucher: z.string().optional(),
});

export const Route = createFileRoute("/book")({
  head: () => pageHead("/book"),
  validateSearch: searchSchema,
  component: Book,
});

function Book() {
  const search = Route.useSearch();
  const navigate = useNavigate();

  const normalizedOffering = search.offering ? (offeringAliases[search.offering] || search.offering) : undefined;
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    offering: normalizedOffering || offerings[0],
    preferred_date: search.event ? `Event: ${search.event}` : "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(Boolean(search.event));

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await submitBookingRequest(form);
      const squareUrl = SQUARE_BOOKING_LINKS[form.offering];
      if (squareUrl) {
        toast.success("Got your details — sending you to Square to pick a time.");
        window.location.href = squareUrl;
        return;
      }
      toast.success("Booking received - Mehtap will be in touch within 24 hours.");
      navigate({ to: "/thanks" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit — please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
    <section className="mx-auto max-w-3xl px-5 sm:px-8 py-16">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Book your session</p>
        <h1 className="mt-2 font-display text-5xl sm:text-6xl text-balance">
          A soft place to land.
        </h1>
        <p className="mt-4 text-muted-foreground text-pretty mx-auto max-w-xl">
          Booking is instant. Choose your session and pick a time that suits you on the calendar — you'll get confirmation straight away.
        </p>
        <a
          href={SQUARE_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-medium text-primary-foreground shadow-soft"
        >
          Book your session now →
        </a>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-foreground/80">
          {[
            "Instant calendar booking",
            "Quiet uptown New Orleans space",
            "Free 15-min discovery call",
          ].map((b) => (
            <li key={b} className="flex items-center gap-3">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-accent">
                <Check className="h-3.5 w-3.5 text-primary" />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 rounded-2xl bg-iridescent p-5 text-sm text-center">
        <Triangle className="mx-auto h-4 w-4" />
        <p className="mt-2 font-medium">Not sure which session is right for you?</p>
        <a href="/quiz" className="mt-1 inline-block underline underline-offset-4">Take the 60-second quiz — it books you straight in →</a>
      </div>

      <div className="mt-10 rounded-3xl border border-border bg-card shadow-card p-5 sm:p-6">
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="w-full flex items-center justify-between gap-4 text-left"
        >
          <span>
            <span className="block font-medium">Don't see your preferred time, or have a question?</span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Send me a note about retreats, events, mentoring or a special request and I'll reply within 24 hours.
            </span>
          </span>
          <ChevronDown className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${showForm ? "rotate-180" : ""}`} />
        </button>

        {showForm && (
      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <label className="block">
            <span className="text-xs font-medium text-muted-foreground">Your name</span>
            <input required value={form.name} onChange={(e) => update("name", e.target.value)}
              className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-muted-foreground">Email</span>
            <input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
              className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </label>
        </div>
        <label className="block">
          <span className="text-xs font-medium text-muted-foreground">Phone</span>
          <input required value={form.phone} onChange={(e) => update("phone", e.target.value)}
            className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-muted-foreground">Which offering calls you?</span>
          <select value={form.offering} onChange={(e) => update("offering", e.target.value)}
            className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
            {offerings.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-medium text-muted-foreground">Preferred date / time</span>
          <input value={form.preferred_date} onChange={(e) => update("preferred_date", e.target.value)}
            placeholder="e.g. weekday evenings, or Sat May 25 afternoon"
            className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-muted-foreground">What's bringing you in? (optional)</span>
          <textarea rows={2} value={form.notes} onChange={(e) => update("notes", e.target.value)}
            placeholder="Anything you'd like Mehtap to know about what you're moving through..."
            className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </label>
        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {SQUARE_BOOKING_LINKS[form.offering] ? "Continue to booking calendar →" : "Request my session"}
        </button>
        <p className="text-[11px] text-center text-muted-foreground">
          By submitting, you agree to be contacted about your session. Your info is never shared.
        </p>
      </form>
        )}
      </div>
    </section>
    <WellnessConsultantSection />
    <GiftCertificateSection voucherFromLink={search.voucher} />
    </>
  );
}

const STRIPE_GIFT_LINK_60 = "https://buy.stripe.com/cNieVegwKc9G4V09XV1Jm0i";
const STRIPE_GIFT_LINK_90 = "https://buy.stripe.com/00wfZi94i7Tqdrw1rp1Jm0n";
const VOUCHER_STORAGE_KEY = "ih-gift-voucher";

type VoucherState =
  | { step: "form" }
  | { step: "pending"; id: string; checkoutUrl: string }
  | { step: "paid"; id: string; info: VoucherStatus; file: Blob | null; previewUrl: string | null };

function checkoutUrlFor(id: string, duration: string | number, email?: string) {
  const link = String(duration) === "90" ? STRIPE_GIFT_LINK_90 : STRIPE_GIFT_LINK_60;
  const params = new URLSearchParams({ client_reference_id: id });
  if (email) params.set("prefilled_email", email);
  return `${link}?${params.toString()}`;
}

function GiftCertificateSection({ voucherFromLink }: { voucherFromLink?: string | undefined }) {
  const [form, setForm] = useState({
    purchaserName: "",
    purchaserEmail: "",
    recipientName: "",
    duration: "60" as "60" | "90",
  });
  const [submitting, setSubmitting] = useState(false);
  const [voucher, setVoucher] = useState<VoucherState>({ step: "form" });

  // Checks with the server; the voucher only unlocks once Stripe has confirmed payment.
  const check = useCallback(async (id: string) => {
    const info = await fetchVoucherStatus(id);
    if (!info) {
      window.localStorage.removeItem(VOUCHER_STORAGE_KEY);
      setVoucher({ step: "form" });
      return;
    }
    if (info.status !== "paid") {
      setVoucher((v) => (v.step === "pending" && v.id === id ? v : { step: "pending", id, checkoutUrl: checkoutUrlFor(id, info.duration) }));
      return;
    }
    setVoucher((v) => (v.step === "paid" && v.id === id ? v : { step: "paid", id, info, file: null, previewUrl: null }));
    try {
      const file = await renderVoucher(await fetchVoucherTemplate(id), {
        recipientName: info.recipientName,
        purchaserName: info.purchaserName,
        code: info.code ?? "",
      });
      setVoucher({ step: "paid", id, info, file, previewUrl: URL.createObjectURL(file) });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not prepare your voucher — please refresh the page.");
    }
  }, []);

  // Pick up a voucher from an emailed link, or one started earlier in this browser.
  useEffect(() => {
    const id = voucherFromLink || window.localStorage.getItem(VOUCHER_STORAGE_KEY);
    if (id) check(id).catch(() => undefined);
  }, [voucherFromLink, check]);

  // While payment is outstanding, keep asking until Stripe confirms it.
  const pendingId = voucher.step === "pending" ? voucher.id : null;
  useEffect(() => {
    if (!pendingId) return;
    const timer = window.setInterval(() => check(pendingId).catch(() => undefined), 4000);
    return () => window.clearInterval(timer);
  }, [pendingId, check]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { id } = await createVoucherRequest(form);
      window.localStorage.setItem(VOUCHER_STORAGE_KEY, id);
      const checkoutUrl = checkoutUrlFor(id, form.duration, form.purchaserEmail);
      setVoucher({ step: "pending", id, checkoutUrl });
      window.open(checkoutUrl, "_blank", "noopener,noreferrer");
      toast.success("Opening secure checkout — your voucher unlocks here once payment is complete.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save your details — please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function startOver() {
    window.localStorage.removeItem(VOUCHER_STORAGE_KEY);
    setVoucher({ step: "form" });
  }

  const shownDuration = voucher.step === "paid" ? String(voucher.info.duration) : form.duration;
  const sampleUrl = shownDuration === "90" ? "/media/gift-voucher-sample-90.jpg" : "/media/gift-voucher-sample-60.jpg";

  return (
    <section id="gift-certificates" className="mx-auto max-w-5xl px-5 sm:px-8 pb-20">
      <div className="rounded-3xl border border-border bg-card shadow-card overflow-hidden grid lg:grid-cols-[1.1fr_1fr]">
        <div className="p-6 sm:p-7">
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Gift a session</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl text-balance">
            A gift of peace, rest and renewal.
          </h2>
          <p className="mt-2 text-sm text-muted-foreground text-pretty">
            Purchase a 60 or 90 minute gift voucher for any session of their choice — Reiki & Sound or Breath & Yoga. After checkout, your personalized voucher is ready to download right here.
          </p>

          {voucher.step === "form" && (
          <form onSubmit={onSubmit} className="mt-4 space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-medium text-muted-foreground">Your name</span>
                <input required value={form.purchaserName} onChange={(e) => setForm((f) => ({ ...f, purchaserName: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </label>
              <label className="block">
                <span className="text-xs font-medium text-muted-foreground">Your email</span>
                <input required type="email" value={form.purchaserEmail} onChange={(e) => setForm((f) => ({ ...f, purchaserEmail: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </label>
            </div>
            <label className="block">
              <span className="text-xs font-medium text-muted-foreground">Recipient's name (optional)</span>
              <input value={form.recipientName} onChange={(e) => setForm((f) => ({ ...f, recipientName: e.target.value }))}
                placeholder="Who is this gift for?"
                className="mt-1 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </label>
            <div>
              <span className="text-xs font-medium text-muted-foreground">Voucher length</span>
              <div className="mt-1 grid grid-cols-2 gap-3">
                {(["60", "90"] as const).map((d) => (
                  <button key={d} type="button" onClick={() => setForm((f) => ({ ...f, duration: d }))}
                    className={`rounded-xl border px-3 py-2 text-sm transition ${form.duration === d ? "border-primary bg-primary/5 font-medium" : "border-input bg-background"}`}>
                    {d} minutes
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft disabled:opacity-60">
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              Continue to secure checkout →
            </button>
            <p className="text-[11px] text-center text-muted-foreground">
              Payment is processed securely by Stripe. After paying, return to this page to download your voucher.
            </p>
          </form>
          )}

          {voucher.step === "pending" && (
            <div className="mt-6 rounded-2xl border border-primary/30 bg-iridescent p-5 text-sm" role="status">
              <p className="font-medium inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Waiting for your payment
              </p>
              <p className="mt-1 text-foreground/80">
                Complete your payment in the Stripe window. This page unlocks your voucher by itself as soon as Stripe confirms it, and we'll also email you a link to download it.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={voucher.checkoutUrl} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground">
                  Open Stripe checkout →
                </a>
                <button type="button" onClick={startOver}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-xs font-medium text-primary">
                  Start over
                </button>
              </div>
            </div>
          )}

          {voucher.step === "paid" && (
            <div className="mt-6 rounded-2xl border border-primary/30 bg-iridescent p-5 text-sm">
              <p className="font-medium">Your voucher is ready.</p>
              <p className="mt-1 text-foreground/80">
                Thank you — your payment is confirmed. Download your {voucher.info.duration}-minute gift voucher below and print or send it to {voucher.info.recipientName || "your recipient"}.
              </p>
              <p className="mt-1 text-foreground/80">Voucher no. {voucher.info.code}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" disabled={!voucher.file}
                  onClick={() => {
                    if (voucher.file) void deliverFile(voucher.file, `Iridescence-Healing-Gift-Voucher-${voucher.info.duration}.jpg`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-medium text-primary-foreground disabled:opacity-60">
                  {!voucher.file && <Loader2 className="h-4 w-4 animate-spin" />}
                  Download {voucher.info.duration}-min voucher →
                </button>
                <button type="button" onClick={startOver}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-xs font-medium text-primary">
                  Buy another voucher
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-accent/40 p-4 sm:p-6 flex items-center justify-center">
          {voucher.step === "paid" && voucher.previewUrl ? (
            <img
              src={voucher.previewUrl}
              alt={`Your ${voucher.info.duration}-minute Iridescence Healing gift voucher`}
              className="w-full max-w-md rounded-xl shadow-soft"
            />
          ) : (
            <img
              src={sampleUrl}
              alt={`Iridescence Healing ${shownDuration}-minute gift voucher preview`}
              width={1100}
              height={850}
              className="w-full max-w-md rounded-xl shadow-soft"
            />
          )}
        </div>
      </div>
    </section>
  );
}

function WellnessConsultantSection() {
  return (
    <section id="wellness-consultant" className="mx-auto max-w-5xl px-5 sm:px-8 py-16">
      <div className="rounded-3xl border border-border bg-card shadow-card overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Bespoke experiences</p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl text-balance">
            Book me as your Wellness Experience Designer & Consultant
          </h2>
          <p className="mt-3 text-sm text-muted-foreground text-pretty">
            I partner with hotels, retreats, corporate teams and private hosts to design immersive wellness experiences—from bespoke guest programming to sound baths, Reiki, cacao ceremonies and transformational group experiences—all thoughtfully tailored to your space and your guests. Whether you are planning a spa day, retreat, wellness weekend, team gathering, wedding celebration or hotel guest offering, I work with you to create an overall wellness experience that weaves together the right treatments, ceremonies and moments of stillness so every guest leaves feeling transformed.
          </p>
          <a
            href="mailto:info@iridescencehealing.com?subject=Wellness%20Experience%20Consultant%20Inquiry"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft"
          >
            Email me about your event →
          </a>
        </div>
      </div>
    </section>
  );
}


