import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/wedding-hero.jpg.asset.json";
import bridal from "@/assets/bridal-blessing.jpg.asset.json";
import couples from "@/assets/couples-connection.jpg.asset.json";
import morning from "@/assets/wedding-morning-natural.jpg.asset.json";
import bachelorette from "@/assets/bachelorette-varied-expressions.jpg.asset.json";
import bachelor from "@/assets/bachelor-breathwork.jpg.asset.json";
import circle from "@/assets/mens-circle.jpg.asset.json";
import reset from "@/assets/post-wedding-reset.jpg.asset.json";

const title = "Wedding & Bridal Wellness Experiences New Orleans | Iridescence Healing";
const description = "Bespoke wedding wellness experiences in New Orleans, including bridal sound baths, couples' cacao ceremonies, bachelor breathwork, men's circles and wedding yoga.";
const assetUrl = (asset: { url: string }) => new URL(asset.url, "https://iridescence-booking-bloom.lovable.app").href;
const pageUrl = "https://iridescence-booking-bloom.lovable.app/wedding-bridal-experiences";

export const Route = createFileRoute("/wedding-bridal-experiences")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: assetUrl(hero) },
      { name: "twitter:image", content: assetUrl(hero) },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "Service",
        name: "Wedding & Bridal Experiences", serviceType: "Wedding wellness",
        description, url: pageUrl, areaServed: { "@type": "City", name: "New Orleans" },
        provider: { "@type": "LocalBusiness", name: "Iridescence Healing", url: "https://iridescence-booking-bloom.lovable.app" },
      }),
    }],
  }),
  component: WeddingBridalExperiences,
});

const experiences = [
  {
    title: "Bridal Blessing Ceremony", eyebrow: "Bridal sound baths & heartfelt intentions",
    text: "A heart-centred gathering incorporating ceremonial cacao, sound healing and intention setting. A beautiful opportunity for the bride and her closest loved ones to connect, celebrate and honour this new chapter.",
    image: assetUrl(bridal), alt: "A bride and her loved ones sharing ceremonial cacao beside crystal singing bowls",
  },
  {
    title: "Couples' Connection Ceremony", eyebrow: "Couples' cacao ceremonies",
    text: "An intimate experience incorporating ceremonial cacao, guided meditation, breathwork and sound healing. Designed to deepen connection, cultivate presence and honour your journey together before or after your wedding.",
    image: assetUrl(couples), alt: "A couple holding hands during an intimate cacao and sound healing ceremony",
  },
  {
    title: "Wedding Morning Ritual", eyebrow: "Wedding morning yoga & presence",
    text: "Begin your wedding day feeling grounded, centred and present. Gentle yoga, meditation and breathwork create a peaceful foundation for the celebrations ahead.",
    image: assetUrl(morning), alt: "A bride, groom and friends enjoying gentle meditation in a leafy courtyard",
  },
  {
    title: "Bachelorette Wellness Experience", eyebrow: "Bachelorette wellness experiences",
    text: "An uplifting and meaningful alternative or addition to traditional bachelorette celebrations. Gather your closest friends for a heart-opening cacao ceremony and immersive sound bath.",
    image: assetUrl(bachelorette), alt: "Met Salih playing crystal singing bowls for friends during a bachelorette sound bath",
  },
  {
    title: "Bachelor Breathwork Experience", eyebrow: "Bachelor party breathwork",
    text: "A powerful and refreshing alternative or addition to traditional bachelor celebrations. Through guided breathwork, movement and sound healing, release tension, reconnect with yourself and share a meaningful experience with your closest friends.",
    image: assetUrl(bachelor), alt: "A groom and his friends practising guided breathwork in a New Orleans courtyard",
  },
  {
    title: "Men's Connection Circle", eyebrow: "Men's circles & groom wellness experiences",
    text: "A supportive gathering for the groom and his closest friends to connect beyond the traditional celebrations. Incorporating guided conversation, breathwork, ceremonial cacao and intention setting, this experience creates space for authentic connection, brotherhood and reflection as the groom steps into a new chapter of his life.",
    image: assetUrl(circle), alt: "A circle of male friends sharing cacao and meaningful conversation",
  },
  {
    title: "Post-Wedding Reset", eyebrow: "Rest, integrate & restore",
    text: "Unwind and replenish after the celebrations with restorative yoga, Reiki and sound healing, allowing your body and mind to rest, integrate and restore.",
    image: assetUrl(reset), alt: "A newlywed couple resting with crystal singing bowls during a restorative sound bath",
  },
];

function EnquiryButton({ experience = "Wedding & Bridal Experiences", partner = false }: { experience?: string; partner?: boolean }) {
  return (
    <Button asChild size="lg" className="h-auto min-h-11 max-w-full whitespace-normal rounded-full px-6 py-3 text-center">
      <Link to="/book" search={{ offering: "Experience Design", event: partner ? "Wedding Planner & Event Partner Enquiry" : experience }}>
        {partner ? "Enquire About a Partnership" : "Enquire About Your Experience"}
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

function WeddingBridalExperiences() {
  return (
    <>
      <section className="wedding-hero relative isolate overflow-hidden">
        <img src={assetUrl(hero)} alt="A bride and groom sharing cacao in a romantic New Orleans garden" width={1792} height={1008} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[85%_center] md:object-[65%_center]" />
        <div className="absolute inset-0 bg-wedding-veil" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 sm:px-8">
          <div className="max-w-lg text-wedding-foreground">
            <p className="text-xs uppercase">New Orleans wedding wellness</p>
            <h1 className="mt-5 font-display text-4xl leading-[1.05] sm:text-6xl [letter-spacing:0]">Wedding &amp; Bridal Experiences</h1>
            <p className="mt-5 max-w-sm font-display text-2xl leading-snug [letter-spacing:0]">Meaningful rituals for life's most beautiful celebrations.</p>
            <div className="mt-7"><EnquiryButton /></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-12 text-center sm:px-8 sm:py-16">
        <Heart className="mx-auto h-5 w-5 text-primary" strokeWidth={1.3} aria-hidden="true" />
        <h2 className="mt-4 font-display text-3xl sm:text-4xl [letter-spacing:0]">A celebration with deeper connection.</h2>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">Create space to slow down, connect and be fully present during one of life's most memorable occasions. Iridescence Healing offers personalised wellness experiences for couples, brides, grooms, wedding parties and their loved ones, bringing a deeper sense of connection, balance and intention to your wedding celebrations in New Orleans.</p>
      </section>

      <section aria-labelledby="wedding-experiences-title" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24">
          <h2 id="wedding-experiences-title" className="mb-12 text-center font-display text-4xl sm:text-5xl [letter-spacing:0]">Our Experiences</h2>
          <div className="space-y-14 sm:space-y-20">
            {experiences.map((experience, index) => (
              <article key={experience.title} className="grid items-center gap-7 md:grid-cols-2 md:gap-12 lg:gap-16">
                <img src={experience.image} alt={experience.alt} width={1472} height={1104} loading="lazy" className={`aspect-[4/3] w-full rounded-lg object-cover ${index % 2 === 1 ? "md:order-2" : ""}`} />
                <div>
                  <p className="text-xs uppercase leading-relaxed text-primary">{experience.eyebrow}</p>
                  <h3 className="mt-3 font-display text-3xl sm:text-4xl [letter-spacing:0]">{experience.title}</h3>
                  <p className="mt-5 leading-relaxed text-muted-foreground">{experience.text}</p>
                  <div className="mt-7"><EnquiryButton experience={experience.title} /></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-rose/15">
        <div className="mx-auto max-w-3xl px-5 py-14 text-center sm:px-8 sm:py-20">
          <p className="text-xs uppercase text-primary">Thoughtfully tailored to you</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl [letter-spacing:0]">Bespoke Experiences</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">Every experience is thoughtfully tailored to your group, intentions and occasion. Sessions are available at your hotel, private residence, wedding venue or our Uptown New Orleans healing space, subject to group size.</p>
          <div className="mt-8"><EnquiryButton /></div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-24">
        <p className="text-xs uppercase text-primary">Creative collaborations</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl [letter-spacing:0]">Wedding Planners &amp; Event Partners</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">We welcome collaborations with wedding planners, luxury hotels, concierge teams and event professionals looking to offer their clients distinctive and personalised wellness experiences.</p>
        <div className="mt-8"><EnquiryButton partner /></div>
      </section>
    </>
  );
}