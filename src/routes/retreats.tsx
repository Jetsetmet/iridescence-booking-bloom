import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Triangle } from "lucide-react";
import { useState } from "react";
import heroImg from "@/assets/costa-rica-waterfall.jpg";
import natureImg from "@/assets/costa-rica-ocean-sunset.jpg";
import { SQUARE_URL } from "@/lib/booking";
// MexicoRetreat hidden on request — component kept at src/components/site/MexicoRetreat.tsx
import { checkoutUrl } from "@/lib/stripe-bookings";
import villaPool from "@/assets/alacati-villa-pool.jpg.asset.json";
import villaGarden from "@/assets/alacati-villa-garden.jpg.asset.json";
import villaLounge from "@/assets/alacati-villa-lounge.jpg.asset.json";
import villaPoolside from "@/assets/alacati-villa-poolside.jpg.asset.json";
import villaOverview from "@/assets/alacati-villa-overview.jpg.asset.json";
import villaExterior from "@/assets/alacati-villa-exterior.jpg.asset.json";

export const Route = createFileRoute("/retreats")({
  head: () => pageHead("/retreats"),
  component: Retreats,
});

function Retreats() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Transformative Retreats</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl text-balance">
            Reconnect with the <span className="italic bg-iridescent bg-clip-text text-transparent">wisdom within</span>.
          </h1>
            <p className="mt-3 text-sm uppercase tracking-[0.2em] text-primary/90">Türkiye · Costa Rica</p>
          <p className="mt-6 text-foreground/80 leading-relaxed text-pretty">
            Immersive journeys in Türkiye and Costa Rica that weave energy healing, cacao, yoga, sound, meditation, breathwork and indigenous Temazcal into the quiet medicine of nature. A safe, nurturing space to release what no longer serves and step into true freedom.
          </p>
          </div>

        <img src={heroImg} alt="Transformative healing retreats in Costa Rica with Met of Iridescence Healing"
          loading="lazy" width={1200} height={1200}
          className="rounded-[2rem] shadow-glow object-cover w-full h-auto md:h-[480px]" />
      </section>


      {/* TURKEY — Whispers of the Ancient Shores */}
      {/* MEXICO — Reignite & Restore: hidden on request, re-add <MexicoRetreat /> to bring it back */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="rounded-[2rem] border border-border bg-card p-8 sm:p-12 shadow-soft">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
          <img
            src="/media/whispers-poster-2027.png"
            alt="Whispers of the Ancient Shores — Yoga & Sound Healing Retreat in Alaçatı, Türkiye, 1–7 June 2027 with Met Salih & Tara Loftis"
            width={1700}
            height={2200}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="rounded-[2rem] shadow-soft object-contain w-full max-w-lg mx-auto h-auto order-2 lg:order-1"
          />
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-2">
              <Triangle className="h-5 w-5 text-primary" />
              <p className="text-xs uppercase tracking-[0.2em] text-primary/80">1–7 June, 2027 · Çeşme / Alaçatı, Türkiye</p>
            </div>
            <h2 className="mt-3 font-display text-4xl">Whispers of the Ancient Shores</h2>
            <p className="mt-2 text-sm text-muted-foreground">A Yoga & Sound Healing Retreat with Met Salih & Tara Loftis · From $2,800 per person</p>
            <p className="mt-4 text-foreground/80 leading-relaxed text-pretty">
              A soul-nourishing journey of yoga, sound healing, cacao, breathwork and movement, woven together with the rich culture, beauty and ancient energy of Türkiye's Aegean shores.
            </p>
            <p className="mt-3 text-foreground/80 leading-relaxed text-pretty">
              An invitation to slow down and immerse yourself in the beauty, rhythm, and soul of Alaçatı. Surrounded by ancient stone streets, sea breezes, olive groves, and the sparkling Mediterranean, we gather to reconnect with simplicity, joy, and the quieter moments that nourish us — including time at Ilıca Beach, famous for its white sand and warm thermal spring water.
            </p>
            <p className="mt-3 text-foreground/80 leading-relaxed text-pretty">
              A journey of connection, beauty, ancient roots, and the art of living well.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/whispers-ancient-shores-2027.pdf" target="_blank" rel="noopener noreferrer" download className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-7 py-3.5 text-sm font-medium hover:bg-accent">
                Download poster (PDF) <ArrowRight className="h-4 w-4" />
              </a>
              <a href="mailto:met@iridescencehealing.com,taraloftylove@gmail.com?subject=Whispers of the Ancient Shores — question" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-7 py-3.5 text-sm font-medium hover:bg-accent">
                Ask a question
              </a>
            </div>
            <p className="mt-3 text-base text-muted-foreground">More info: <a href="tel:+15043453444" className="font-medium underline decoration-dotted underline-offset-4 hover:text-foreground">+1 504 345 3444</a></p>
          </div>
          </div>

          <section aria-labelledby="alacati-villa-heading" className="mt-12 border-t border-border pt-10">
            <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Your retreat home · Çeşme / Alaçatı</p>
            <h3 id="alacati-villa-heading" className="mt-2 font-display text-3xl">A private villa by the beach</h3>
            <p className="mt-4 max-w-3xl text-foreground/80 leading-relaxed">
              Our home for the week is a beautiful private villa in Çeşme / Alaçatı, with a pool, garden, sauna and gym—a peaceful little haven to unwind and feel at home. Just a four-minute walk from the beach, there’s privacy and space to enjoy slow mornings, sea air and lovely moments together.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { asset: villaPool, alt: "Private Alaçatı villa with swimming pool and garden", width: 1440, height: 960 },
                { asset: villaGarden, alt: "Villa garden with colourful cushions and outdoor seating", width: 1800, height: 1348 },
                { asset: villaLounge, alt: "Covered villa lounge overlooking the garden", width: 1200, height: 800 },
                { asset: villaPoolside, alt: "Poolside seating and shaded dining area at the villa", width: 1800, height: 1200 },
                { asset: villaOverview, alt: "Aerial view of the private villa and its swimming pool", width: 1800, height: 1163 },
                { asset: villaExterior, alt: "Villa exterior with private garden and pool", width: 1800, height: 1350 },
              ].map((photo) => (
                <img
                  key={photo.asset.asset_id}
                  src={`https://iridescence-booking-bloom.lovable.app${photo.asset.url}`}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-soft"
                />
              ))}
            </div>
          </section>

          <hr className="my-14 border-t border-border" />

          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Investment</p>
          <p className="mt-2 text-sm text-muted-foreground">1–7 June, 2027 · Alaçatı, Türkiye · Tiered pricing — rates go up Nov 1 and again Feb 1</p>

          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            {[
              {
                room: "Shared room",
                stripe: checkoutUrl("alacatiSharedRoom"),
                tiers: [
                  { price: "$2,800", note: "Book by November 1, 2026" },
                  { price: "$2,900", note: "Nov 1, 2026 – Feb 1, 2027" },
                  { price: "$3,100", note: "After February 1, 2027" },
                ],
              },
              {
                room: "Single room",
                stripe: checkoutUrl("alacatiSingleRoom"),
                tiers: [
                  { price: "$3,300", note: "Book by November 1, 2026" },
                  { price: "$3,400", note: "Nov 1, 2026 – Feb 1, 2027" },
                  { price: "$3,500", note: "After February 1, 2027" },
                ],
              },
            ].map((p) => (
              <div key={p.room} className="rounded-2xl border border-border bg-background/60 p-6">
                <h3 className="font-display text-2xl">{p.room}</h3>
                <p className="mt-1 text-sm text-muted-foreground">per person · tiered pricing</p>
                <ul className="mt-4 divide-y divide-border">
                  {p.tiers.map((t, i) => (
                    <li key={i} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="font-display text-2xl text-primary">{t.price}</span>
                      <span className="text-xs text-muted-foreground text-right">{t.note}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={p.stripe}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft"
                  >
                    Confirm & pay <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link
                    to="/book"
                    search={{ offering: "Retreat", event: `Whispers of the Ancient Shores — 1–7 June 2027 · ${p.room}` }}
                    className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-6 py-3 text-sm font-medium text-primary hover:bg-accent"
                  >
                    Reserve this room <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-10 grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="font-display text-2xl">Your experience includes</h3>
              <ul className="mt-4 space-y-2 text-sm text-foreground/85 list-disc pl-5">
                <li>6 nights accommodation in a private villa in Çeşme / Alaçatı</li>
                <li>Daily hotel breakfast & selected dinners</li>
                <li>Daily yoga & meditation</li>
                <li>Sound healing journey & cacao ceremony</li>
                <li>Breathwork & gentle somatic movement</li>
                <li>Beach time at Ilıca Beach</li>
                <li>Authentic local cuisine</li>
                <li>Excursions, culture & exploration</li>
                <li>Time to rest, connect & rejuvenate</li>
              </ul>
            </div>
            <div>
              <h3 className="font-display text-2xl">Explore Alaçatı</h3>
              <ul className="mt-4 space-y-2 text-sm text-foreground/85 list-disc pl-5">
                <li>Charming whitewashed stone streets</li>
                <li>Local markets & artisans</li>
                <li>Turkish cuisine & seaside cafés</li>
                <li>Ancient energy & Aegean beauty</li>
              </ul>
              <h3 className="mt-8 font-display text-2xl">Your Facilitators</h3>
              <p className="mt-3 text-base text-foreground/85">
                <strong>Mehtap “Met” Salih &amp; Tara Loftis</strong>
              </p>
              <p className="mt-3 text-sm text-foreground/85 leading-relaxed">
                Met and Tara are longtime friends, yoga teachers and holistic healing practitioners who share a deep love of travel, connection, movement and creating meaningful experiences. Together, they weave yoga, breathwork, sound healing, Reiki, ceremonial cacao and intuitive practices into spaces that invite you to slow down, reconnect and simply be.
              </p>
              <p className="mt-2 text-sm text-foreground/85 leading-relaxed">
                Their approach is warm, grounded and joyful—balancing moments of reflection and restoration with adventure, laughter, culture and community. This retreat is an invitation to experience the beauty of Türkiye while reconnecting with yourself and sharing the journey with others.
              </p>
            </div>
          </div>
          <hr className="my-14 border-t border-border" />

          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Deposit</p>
          <h3 className="mt-2 font-display text-3xl">Secure your spot</h3>
          <p className="mt-3 max-w-2xl text-foreground/80 leading-relaxed">
            Reserve your place with a deposit per person — the remaining balance is due before the retreat. Your deposit is fully applied to your total, and room rates follow the tiers above.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={checkoutUrl("alacatiDeposit")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-soft">
              Pay deposit <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/book"
              search={{ offering: "Retreat", event: "Whispers of the Ancient Shores — 1–7 June 2027 · Deposit" }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-7 py-3.5 text-sm font-medium text-primary hover:bg-accent"
            >
              Reserve with a deposit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <hr className="my-14 border-t border-border" />

          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Itinerary</p>
          <p className="mt-2 text-sm text-muted-foreground">Alaçatı, Türkiye | June 1–7 | 6 Nights / 7 Days · Subject to change</p>

          <div className="mt-8 grid md:grid-cols-2 gap-8">
            {[
              {
                day: "Day 1",
                title: "Arrival | Welcome to Alaçatı",
                items: [
                  "Arrival and settle in prior to 4pm",
                  "4pm — Opening circle & grounding practice",
                  "6pm — Welcome dinner at hotel",
                  "Set intentions for the week and introductions",
                ],
              },
              {
                day: "Day 2",
                title: "Intro to Alaçatı",
                items: [
                  "8am — Morning practice: Vinyasa",
                  "9am — Breakfast",
                  "Explore Alaçatı — the beautiful village, its cobbled streets, cafés, boutiques and local market culture",
                  "5:30pm — Cacao Ceremony, Ecstatic Dance, Sound Bath",
                  "7:30pm — Dinner at hotel",
                ],
              },
              {
                day: "Day 3",
                title: "Aegean Sea Adventure",
                items: [
                  "8am — Morning practice: Kundalini",
                  "9am — Breakfast",
                  "11am — Leave for the beach · Beach Day",
                  "Head to the coast with the option for windsurfing, paddleboarding or other water sports",
                  "5:30pm — Evening practice",
                  "7:30pm — Dinner offsite",
                ],
              },
              {
                day: "Day 4",
                title: "Explore Ancient Cities",
                items: [
                  "8am — Morning practice: Kriya",
                  "9am — Breakfast",
                  "Explore Ildir & Erythrai and possible boat excursion",
                  "5:30pm — Evening practice",
                  "7:30pm — Dinner offsite",
                ],
              },
              {
                day: "Day 5",
                title: "Turkish Spa Day",
                items: [
                  "8am — Morning practice: Ashtanga",
                  "9am — Breakfast",
                  "Spa Day — experience a traditional Turkish hammam",
                  "Turkish Bath (included) · Massage & Treatments (extra cost)",
                  "5:30pm — Evening practice",
                  "7:30pm — Dinner offsite",
                ],
              },
              {
                day: "Day 6",
                title: "Freedom & Celebration",
                items: [
                  "8am — Morning yoga, breathwork, and meditation",
                  "9am — Breakfast",
                  "Free day for shopping and creating your own adventure — shopping, beach, cafés or simply doing nothing. We create the day with group input",
                  "5:30pm — Movement & Sound Bath",
                  "7:30pm — Farewell Dinner at hotel",
                ],
              },
              {
                day: "Day 7",
                title: "Integration & Departure",
                items: [
                  "8am — Morning practice and closing circle",
                  "9am — Breakfast",
                  "A beautiful opportunity to reflect on what you are taking home with you — breakfast together, hugs, departures and onward journeys",
                ],
              },
            ].map((d, i) => (
              <div key={i} className="rounded-2xl border border-border bg-background/60 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-primary/80">{d.day}</p>
                <h3 className="mt-1 font-display text-2xl">{d.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-foreground/85 list-disc pl-5">
                  {d.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TURKEY — Resonance & Remembrance */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="rounded-[2rem] border border-border bg-card p-8 sm:p-12 shadow-soft grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-2">
              <Triangle className="h-5 w-5 text-primary" />
              <p className="text-xs uppercase tracking-[0.2em] text-primary/80">June 9–15, 2026 · Turkey</p>
            </div>
            <h2 className="mt-3 font-display text-4xl">Resonance & Remembrance</h2>
            <p className="mt-2 text-sm text-muted-foreground">An Istanbul & Cappadocia Journey of Self-Discovery · $4,200 per person · Only 10 spots available</p>
            <p className="mt-4 text-foreground/80 leading-relaxed text-pretty">
              Join us on a journey through the vibrant energy of Istanbul and the ancient landscapes of Cappadocia as we slow down, regulate the nervous system, release old stories, and reconnect with our inner truth.
            </p>
            <p className="mt-3 text-foreground/80 leading-relaxed text-pretty">
              Through breathwork, sound healing, ceremonial cacao, somatic practices, and meaningful connection, this retreat offers space to reset, remember, and return to self.
            </p>
            <p className="mt-3 text-foreground/80 leading-relaxed text-pretty">
              More than a spiritual retreat, <em>Resonance & Remembrance</em> is also an invitation to experience the beauty and magic of Turkey — wandering the Grand Bazaar, enjoying Turkish coffee, taking in breathtaking landscapes, experiencing the warmth of the hammam, savoring beautiful cuisine, and allowing yourself to be nurtured, inspired and pampered along the way.
            </p>
            <p className="mt-3 text-foreground/80 leading-relaxed text-pretty">
              A journey of ancient roots, inner transformation, culture, beauty, and remembrance.
            </p>
            <ul className="mt-5 space-y-1.5 text-sm text-foreground/80 list-disc pl-5">
              <li>Luxury hotel with wellness spa, including pool and Turkish hammam in Cappadocia</li>
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="mailto:info@iridescencehealing.com?subject=Reserving%20my%20spot%20%E2%80%94%20Resonance%20%26%20Remembrance%20Retreat" className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/70 px-7 py-3.5 text-sm font-medium text-primary hover:bg-accent">
                Reserve your spot <ArrowRight className="h-4 w-4" />
              </a>
              <a href={checkoutUrl("istanbulRetreat")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-soft">
                Confirm & pay <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/resonance-remembrance-2027.pdf" target="_blank" rel="noopener noreferrer" download className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-7 py-3.5 text-sm font-medium hover:bg-accent">
                Download poster (PDF) <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-7 py-3.5 text-sm font-medium hover:bg-accent">
                Ask a question
              </Link>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Full cancellation available up to 3 months before the retreat date.</p>
          </div>
          <img
            src="/media/istanbul-cappadocia-2027-poster.jpg"
            alt="Resonance & Remembrance — Istanbul & Cappadocia retreat poster"
            width={1224}
            height={1584}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="rounded-[2rem] shadow-soft object-contain w-full max-w-[38rem] mx-auto h-auto"
          />
        </div>
      </section>

      {/* Resonance & Remembrance — Itinerary */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="rounded-[2rem] border border-border bg-card p-8 sm:p-12 shadow-soft">
          <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Itinerary</p>
          <h2 className="mt-2 font-display text-4xl">Resonance & Remembrance</h2>
          <p className="mt-2 text-sm text-muted-foreground">A 7-Day Journey Through Istanbul & Cappadocia · Subject to change</p>

          <div className="mt-8 grid md:grid-cols-2 gap-8">
            {[
              {
                day: "Day 1",
                title: "Arrival in İstanbul",
                items: ["Arrival & boutique hotel check-in", "Welcome circle & intention setting", "Sunset Bosphorus Cruise", "Traditional Turkish welcome dinner"],
              },
              {
                day: "Day 2",
                title: "The Heart of İstanbul",
                items: ["Morning yoga, breathwork & meditation", "Explore the Blue Mosque & Hagia Sophia", "Wander the Grand Bazaar", "Traditional Turkish coffee experience", "Group dinner"],
              },
              {
                day: "Day 3",
                title: "Ancient Rituals",
                items: ["Morning yoga & breathwork", "Traditional Turkish Hammam experience", "Visit the Spice Bazaar", "Flight to Cappadocia", "Evening at leisure"],
              },
              {
                day: "Day 4",
                title: "Landscapes of Wonder",
                items: ["Optional sunrise hot air balloon flight", "Breathwork amongst the valleys", "Explore Göreme Open-Air Museum", "Free afternoon to relax or explore", "Whirling Dervish Ceremony then dinner"],
              },
              {
                day: "Day 5",
                title: "Culture, Connection & Ceremony",
                items: ["Morning movement practice", "Heart-opening cacao ceremony", "Explore an ancient underground city", "Visit a local artisan village", "Sunset sound healing journey"],
              },
              {
                day: "Day 6",
                title: "Integration & Celebration",
                items: ["Sunrise valley walk", "Free time to rest or explore", "Closing ceremony", "Farewell celebration dinner"],
              },
              {
                day: "Day 7",
                title: "Farewell",
                items: ["Final meditation & reflection", "Breakfast", "Airport transfers"],
              },
            ].map((d, i) => (
              <div key={i} className="rounded-2xl border border-border bg-background/60 p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-primary/80">{d.day}</p>
                <h3 className="mt-1 font-display text-2xl">{d.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-foreground/85 list-disc pl-5">
                  {d.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-10">
            <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Included</p>
            <h3 className="mt-2 font-display text-3xl">Your Experience Includes</h3>

            <h4 className="mt-8 font-display text-2xl">İstanbul</h4>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-foreground/85 list-disc pl-5">
              <li>3 nights boutique accommodation in İstanbul</li>
              <li>Daily breakfast</li>
              <li>Selected lunches & dinners</li>
              <li>Private airport transfers & luxury ground transportation</li>
              <li>Guided visits to the Blue Mosque, Hagia Sophia & Grand Bazaar</li>
              <li>Bosphorus Sunset Cruise</li>
              <li>Traditional Turkish Hammam experience</li>
              <li>Turkish coffee & fortune reading experience</li>
              <li>Welcome circle & intention setting</li>
            </ul>

            <h4 className="mt-8 font-display text-2xl">Cappadocia</h4>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-foreground/85 list-disc pl-5">
              <li>4 nights boutique accommodation in Cappadocia</li>
              <li>Internal flight from İstanbul to Cappadocia</li>
              <li>Göreme Open-Air Museum</li>
              <li>Exploration of an ancient underground city</li>
              <li>Visit to a local artisan village</li>
              <li>Guided valley walk in Cappadocia</li>
              <li>Whirling Dervish Ceremony</li>
              <li>Plenty of free time to relax, explore and soak in the beauty of Türkiye</li>
            </ul>

            <h4 className="mt-8 font-display text-2xl">Healing & Wellness Practices</h4>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-foreground/85 list-disc pl-5">
              <li>Daily yoga, breathwork & meditation</li>
              <li>Immersive sound healing journey</li>
              <li>Ceremonial cacao experience</li>
              <li>Gentle somatic movement & nervous system practices</li>
              <li>Access to wellness facilities at both boutique hotels</li>
              <li>Welcome & closing ceremonies</li>
            </ul>

            <h4 className="mt-8 font-display text-2xl">Optional Experiences</h4>
            <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm text-foreground/85 list-disc pl-5">
              <li>Sunrise hot air balloon flight</li>
              <li>Additional spa treatments & massages</li>
              <li>Horseback riding through the valleys</li>
            </ul>
          </div>
        </div>
      </section>


      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <img src={natureImg} alt="Sunset ocean swim in Costa Rica — healing retreat with Iridescence Healing"
            width={1200} height={1200}
            className="rounded-[2rem] shadow-soft object-cover w-full h-auto md:h-[420px] order-2 md:order-1" />
          <div className="order-1 md:order-2">
            <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Why Costa Rica</p>
            <h2 className="mt-2 font-display text-4xl">The land remembers you.</h2>
            <p className="mt-4 text-foreground/80 leading-relaxed text-pretty">
              Lush jungles, warm ocean and a rhythm that invites you to slow down and listen. Costa Rica holds a nurturing, healing presence — many feel an unexplainable shift here, as if the land helps them remember themselves.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        <div className="rounded-[2rem] border border-border bg-card p-8 sm:p-12 shadow-soft">
          <div className="flex items-center gap-2">
            <Triangle className="h-5 w-5 text-primary" />
            <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Private journey</p>
          </div>
          <h2 className="mt-3 font-display text-4xl">4-Day Oneness Spiritual Emergence Retreat</h2>
          <p className="mt-2 text-sm text-muted-foreground">Costa Rica · Teens, Young Adults & Adults · <a href={SQUARE_URL} target="_blank" rel="noreferrer" className="underline hover:text-primary">From $4,422 pp</a></p>
          <p className="mt-4 text-foreground/80 leading-relaxed text-pretty max-w-3xl">
            A one-on-one sanctuary in Costa Rica's wilderness — a gentle yet profound reset to shed old patterns, soothe the nervous system and awaken the joy that lives within. Designed with your heart's vision in mind.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-foreground/80 list-disc pl-5">
            <li>Daily sunrise Kundalini yoga & breathwork</li>
            <li>Daily cacao ceremony with vocal activation</li>
            <li>Daily nature immersion — beach, jungle, waterfalls</li>
            <li>Two Crystal Reiki sound healing sessions</li>
            <li>Inner-child journaling & toning (vagus nerve)</li>
            <li>Four integration calls</li>
            <li>Farm-to-table plant-based meals, juices & smoothies</li>
            <li>One massage</li>
            <li>Luxury accommodation & airport transfer</li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/Oneness_Retreat_Costa_Rica.pdf"
              target="_blank" rel="noopener noreferrer" download
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-soft">
              Download brochure <ArrowRight className="h-4 w-4" />
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-7 py-3.5 text-sm font-medium hover:bg-accent">
              Ask a question
            </Link>
          </div>
        </div>
        <RetreatFitQuiz />
      </section>

      <section className="mx-auto max-w-4xl px-5 sm:px-8 pb-20">
        <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Pricing</p>
        <h2 className="mt-2 font-display text-3xl">Retreat investment</h2>
        <ul className="mt-6 divide-y divide-border rounded-2xl border border-border bg-card/50">
          {[
            { label: "Resonance & Remembrance", duration: "June 9–15, 2026 · Istanbul & Cappadocia", price: "$4,200 per person", href: checkoutUrl("istanbulRetreat") },
            { label: "Whispers of the Ancient Shores", duration: "1–7 June 2027 · Alaçatı, Türkiye", price: "From $2,800 pp", href: checkoutUrl("alacatiSharedRoom") },
            { label: "4-Day Oneness Spiritual Emergence", duration: "Private · Costa Rica", price: "Varies" },
          ].map((t, i) => (
            <li key={i} className="flex items-baseline justify-between gap-4 px-5 py-4">
              <div>
                <div className="text-sm font-medium">{t.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{t.duration}</div>
              </div>
              {'href' in t && t.href ? (
                <a href={t.href} target="_blank" rel="noopener noreferrer" className="text-sm font-display text-primary whitespace-nowrap hover:underline">{t.price}</a>
              ) : (
                <Link to="/book" search={{ offering: "Retreat", event: `${t.label} — ${t.duration}` }} className="text-sm font-display text-primary whitespace-nowrap hover:underline">{t.price}</Link>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Link to="/offerings" className="text-sm text-muted-foreground hover:text-foreground">← All offerings</Link>
        </div>
      </section>

    </>
  );
}

function RetreatFitQuiz() {
  const questions = [
    "I'm craving a deep reset for my nervous system and a softer pace.",
    "I feel called to ancient lands, ceremony and sacred sound.",
    "I'm ready to gently release old stories and patterns.",
    "I'd love to journey in a small, intentional group.",
    "I'm open to breathwork, cacao and somatic practices.",
  ];
  const [answers, setAnswers] = useState<boolean[]>(Array(questions.length).fill(false));
  const [submitted, setSubmitted] = useState(false);
  const yesCount = answers.filter(Boolean).length;

  return (
    <div className="mt-10 rounded-[2rem] border border-border bg-card/60 p-8 sm:p-10 shadow-soft">
      <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Is this retreat for you?</p>
      <h3 className="mt-2 font-display text-3xl">A short heart check-in.</h3>
      <p className="mt-2 text-sm text-muted-foreground">Tick what feels true — there are no wrong answers.</p>
      <ul className="mt-6 space-y-3">
        {questions.map((q, i) => (
          <li key={i}>
            <label className="flex items-start gap-3 text-sm text-foreground/85 cursor-pointer">
              <input
                type="checkbox"
                checked={answers[i]}
                onChange={(e) => {
                  const next = [...answers];
                  next[i] = e.target.checked;
                  setAnswers(next);
                  setSubmitted(false);
                }}
                className="mt-1 h-4 w-4 rounded border-input accent-primary"
              />
              <span>{q}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft"
        >
          See if it's a fit
        </button>
        <Link to="/contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-6 py-3 text-sm font-medium hover:bg-accent">
          Ask a question <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      {submitted && (
        <div className="mt-6 rounded-2xl border border-border bg-background/60 p-5 text-sm text-foreground/85">
          {answers[0] ? (
            <p>
              The 4-Day Oneness Spiritual Emergence Retreat in Costa Rica is calling you — a private, deeply nurturing reset at a softer pace.{" "}
              <Link to="/contact" className="underline underline-offset-4 hover:text-primary">Reach out to reserve your spot →</Link>
            </p>
          ) : yesCount >= 4 ? (
            <p>This retreat is calling you. Reach out and let's hold a space for you.</p>
          ) : yesCount >= 2 ? (
            <p>There's a soft yes here. Let's connect so I can answer any questions and help you feel into it.</p>
          ) : (
            <p>This may not be the right journey at this moment — and that's okay. Reach out and we can explore what would truly serve you.</p>
          )}
        </div>
      )}
    </div>
  );
}