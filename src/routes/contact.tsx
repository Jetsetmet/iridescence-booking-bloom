import { createFileRoute } from "@tanstack/react-router";
import { Triangle } from "lucide-react";
import { SQUARE_URL } from "@/lib/booking";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Mehtap - Reiki & Sound Healing in New Orleans" },
      { name: "description", content: "Contact Mehtap for Reiki, sound healing, cacao ceremonies, breathwork, yoga and private group sessions in uptown New Orleans." },
      { property: "og:title", content: "Contact Mehtap - Reiki & Sound Healing in New Orleans" },
      { property: "og:description", content: "Contact Mehtap for Reiki, sound healing, cacao ceremonies, breathwork, yoga and private group sessions in uptown New Orleans." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <section className="mx-auto max-w-3xl px-5 sm:px-8 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Reach out</p>
      <h1 className="mt-2 font-display text-5xl sm:text-6xl text-balance">Let's connect.</h1>
      <p className="mt-4 text-muted-foreground text-pretty">
        Questions, custom sessions, or private group ceremonies — I'd love to hear what brought you here.
      </p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <a href={SQUARE_URL} target="_blank" rel="noreferrer" className="rounded-3xl border border-border bg-card p-6 shadow-card hover:shadow-glow transition-shadow">
          <Triangle className="h-5 w-5 mx-auto text-primary" />
          <div className="mt-3 font-medium text-sm">Book a session</div>
          <div className="mt-1 text-xs text-muted-foreground">Square Appointments</div>
        </a>
        <button
          type="button"
          onClick={(e) => {
            const user = "met";
            const domain = "iridescencehealing.com";
            window.location.href = `mailto:${user}@${domain}`;
            const label = e.currentTarget.querySelector("[data-email]");
            if (label) label.textContent = `${user}@${domain}`;
          }}
          className="rounded-3xl border border-border bg-card p-6 shadow-card hover:shadow-glow transition-shadow text-left w-full"
        >
          <Triangle className="h-5 w-5 mx-auto text-primary" />
          <div className="mt-3 font-medium text-sm text-center">Email</div>
          <div data-email className="mt-1 text-xs text-muted-foreground break-all text-center">Click to reveal</div>
        </button>
        <a href="https://instagram.com/iridescence_healing" target="_blank" rel="noreferrer" className="rounded-3xl border border-border bg-card p-6 shadow-card hover:shadow-glow transition-shadow">
          <Triangle className="h-5 w-5 mx-auto text-primary" />
          <div className="mt-3 font-medium text-sm">Instagram</div>
          <div className="mt-1 text-xs text-muted-foreground">@iridescence_healing</div>
        </a>
        <a href="https://www.instagram.com/jetsetmet/" target="_blank" rel="noreferrer" className="rounded-3xl border border-border bg-card p-6 shadow-card hover:shadow-glow transition-shadow">
          <Triangle className="h-5 w-5 mx-auto text-primary" />
          <div className="mt-3 font-medium text-sm">Instagram</div>
          <div className="mt-1 text-xs text-muted-foreground">@jetsetmet</div>
        </a>
        <a
          href="https://maps.google.com/?q=4932+Prytania+St+Suite+D+New+Orleans+LA+70130"
          target="_blank"
          rel="noreferrer"
          className="rounded-3xl border border-border bg-card p-6 shadow-card hover:shadow-glow transition-shadow"
        >
          <Triangle className="h-5 w-5 mx-auto text-primary" />
          <div className="mt-3 font-medium text-sm">Location</div>
          <div className="mt-1 text-xs text-muted-foreground">4932 Prytania St, Suite D<br />New Orleans, LA 70130</div>
        </a>
        <div className="rounded-3xl border border-border bg-card p-6 shadow-card flex flex-col items-center justify-center">
          <Triangle className="h-5 w-5 text-primary" />
          <p className="mt-3 font-display text-base text-balance italic">"What you seek is seeking you."</p>
          <div className="mt-1 text-xs text-muted-foreground">— Rumi</div>
        </div>
      </div>
      <div className="mt-10 overflow-hidden rounded-3xl border border-border shadow-card">
        <iframe
          title="Iridescence Healing location map"
          src="https://www.google.com/maps?q=4932+Prytania+St+Suite+D+New+Orleans+LA+70130&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
