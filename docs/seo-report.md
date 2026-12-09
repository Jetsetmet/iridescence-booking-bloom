# Iridescence Healing — SEO implementation and verification report

**Prepared:** December 9, 2026  
**Official search identity:** https://www.iridescencehealing.com  
**Scope:** Behind-the-scenes optimisation only; no new pages or visible content changes.

## Summary

Reviewed 25 existing page addresses: 20 indexable public pages, one existing redirect and four utility/admin pages. Implemented unique leaf-page titles, descriptions, Open Graph and Twitter metadata; self-referencing official-domain canonicals; explicit indexing decisions; consistent business and founder schema; service and supported offer information; three dated Event records; a cacao Product; WebSite, WebPage and BreadcrumbList records. Added the existing brand logo as a search icon. Corrected the sitemap to cover every indexable public page, including Wedding & Bridal Experiences and Experience Design.

**This is implementation, not a promise of rankings.** First-page or top-three positions cannot be guaranteed. Google indexing, clicks, impressions and current rankings could not be verified because no accessible Search Console connection was available. Publishing and ownership verification remain necessary.

## Preservation verification

- Automated before/after browser comparison across all 25 addresses found no changes to body wording, link labels or destinations, photograph URLs/classes, or form controls.
- The wedding page was checked at 1440px, 864px and 390px; no horizontal overflow or JavaScript errors was observed. Screenshot differences were confined to the existing button’s interaction state at 1440px; 864px and mobile pixels matched exactly.
- Wedding enquiry navigation still opens the existing booking form with “Experience Design” selected and the wedding event context populated.
- Square booking and Stripe destinations are unchanged. No payments, gift purchases, booking submissions or enquiry emails were made during verification.
- Booking, payment, enquiry delivery, Mailchimp, email approval and tracking implementation were not changed.
- Existing CSS, fonts, navigation, pricing, images, layouts and deployment configuration are unchanged.
- The existing `/meditation` redirect to `/breath-yoga` remains unchanged.
- One image-description correction removed pricing/urgency and incorrect local-event wording from the virtual event’s alt text; the actual image and all visible event wording are unchanged.

## Initial audit evidence

The fresh foundations scan reported: homepage reachable; SSR meaningful content available to search engines; mobile viewport and language configured; robots permits crawlers; sitemap well-formed; search and sharing text present; AI assistants receive the platform’s existing markdown rendering. Its only failing foundation was the missing site icon, now corrected.

Source review found additional issues beyond that scan: many missing leaf canonicals, legacy meta-keyword tags, repeated root page metadata, duplicate/disconnected business schema, an empty telephone, an incomplete address, an unsupported city-centre coordinate and a missing `/og.jpg` schema image. These were corrected or removed. Two public experience pages were absent from the sitemap; the redirected meditation address was unnecessarily listed.

Before edits, www, non-www and the Lovable origin each returned HTTP 200 and canonicalised to the Lovable origin. Canonicals now consistently identify the official www domain. No server redirects were added because the branded domain’s external hosting configuration is not available here.

## Page titles, descriptions and keyword assignments

Keywords below are strategy assignments, **not** HTML meta-keyword tags or hidden text. Each existing page retains its URL and visible copy. Local intent is assigned narrowly: Reiki to its local page; sound healing and sound baths to their respective local pages; combined Crystal Reiki & Sound session details to the modality page. The homepage targets the business and broader wellness intent to reduce unnecessary duplication.

### `/` — Public/indexable

**Title:** Reiki, Sound & Wellness in New Orleans | Iridescence Healing  
**Description:** Private Reiki, sound healing, breathwork and cacao experiences with Met Salih in Uptown New Orleans. Explore sessions, ceremonies, events and retreats.  
**Canonical / og:url:** https://www.iridescencehealing.com/  
**Primary intent:** Iridescence Healing New Orleans  
**Secondary terms:** holistic wellness New Orleans, private healing sessions, energy healing Uptown New Orleans  
**Offering records:** Business, collection or utility information; no invented offering

### `/about` — Public/indexable

**Title:** Met Salih, Reiki Master in New Orleans | Iridescence Healing  
**Description:** Meet Mehtap (Met) Salih, Reiki Master, certified sound healer and yoga teacher. Explore her approach, qualifications and healing practice in New Orleans.  
**Canonical / og:url:** https://www.iridescencehealing.com/about  
**Primary intent:** Met Salih Reiki Master  
**Secondary terms:** Reiki practitioner New Orleans, certified sound healer, intuitive energy healing  
**Offering records:** Business, collection or utility information; no invented offering

### `/offerings` — Public/indexable

**Title:** Healing Sessions in New Orleans | Iridescence Healing  
**Description:** Explore Reiki & Sound, The Resonance Reset, cacao ceremonies, breathwork, Kundalini yoga and six-week self-love mentoring with Met in New Orleans.  
**Canonical / og:url:** https://www.iridescencehealing.com/offerings  
**Primary intent:** healing sessions New Orleans  
**Secondary terms:** private wellness sessions, holistic healing experiences, New Orleans wellness offerings  
**Offering records:** Business, collection or utility information; no invented offering

### `/crystal-reiki` — Public/indexable

**Title:** Crystal Reiki & Sound Sessions | Iridescence Healing NOLA  
**Description:** Private Crystal Reiki and sound sessions in Uptown New Orleans with Met. Explore chakra balancing, crystal bowls, student sessions and group venue bookings.  
**Canonical / og:url:** https://www.iridescencehealing.com/crystal-reiki  
**Primary intent:** Crystal Reiki New Orleans  
**Secondary terms:** Reiki and sound healing, chakra balancing New Orleans, private Reiki sessions, group sound healing  
**Offering records:** Crystal Reiki and Sound, Student Reiki Session, Private Reiki & Sound Session, Group Reiki & Sound Booking, Retreat & Venue Sound Healing

### `/reiki-new-orleans` — Public/indexable

**Title:** Reiki New Orleans with Master Met Salih | Iridescence Healing  
**Description:** Book Reiki in New Orleans with Reiki Master Met Salih. Intuitive energy work, crystals and chakra balancing in a quiet Uptown space, with virtual options.  
**Canonical / og:url:** https://www.iridescencehealing.com/reiki-new-orleans  
**Primary intent:** Reiki New Orleans  
**Secondary terms:** Reiki Master New Orleans, energy healing New Orleans, Reiki near me, intuitive Reiki  
**Offering records:** Reiki

### `/sound-healing-new-orleans` — Public/indexable

**Title:** Sound Healing New Orleans | Iridescence Healing  
**Description:** Explore sound healing in New Orleans with Met: crystal singing bowls, chimes, gongs and meditative sound journeys. Private sessions and group experiences.  
**Canonical / og:url:** https://www.iridescencehealing.com/sound-healing-new-orleans  
**Primary intent:** sound healing New Orleans  
**Secondary terms:** crystal singing bowl healing, private sound healing, sound healing near me  
**Offering records:** Sound Healing

### `/sound-bath-new-orleans` — Public/indexable

**Title:** Sound Bath New Orleans | Private & Group | Iridescence Healing  
**Description:** Private and group sound baths in New Orleans with crystal singing bowls. Explore sound bath experiences for couples, weddings, retreats and corporate groups.  
**Canonical / og:url:** https://www.iridescencehealing.com/sound-bath-new-orleans  
**Primary intent:** sound bath New Orleans  
**Secondary terms:** sound bath near me, private sound baths, group sound baths, corporate sound baths, couples sound healing  
**Offering records:** Private Sound Baths, Group Sound Baths, Wedding Sound Baths, Corporate Sound Baths

### `/resonance-release` — Public/indexable

**Title:** The Resonance Reset in New Orleans | Iridescence Healing  
**Description:** The Resonance Reset is a private 90–120 minute experience weaving breathwork, sound, Reiki and intuitive somatic release with Met in New Orleans.  
**Canonical / og:url:** https://www.iridescencehealing.com/resonance-release  
**Primary intent:** The Resonance Reset  
**Secondary terms:** somatic breathwork New Orleans, intuitive somatic release, nervous system reset, mind-body wellness  
**Offering records:** The Resonance Reset, The Resonance Reset — 3-session journey

### `/breath-yoga` — Public/indexable

**Title:** Breathwork & Kundalini Yoga NOLA | Iridescence Healing  
**Description:** Private breathwork, meditation and Kundalini yoga in New Orleans or online with Met. Explore 60- and 90-minute sessions and Saturday yoga at Spyre.  
**Canonical / og:url:** https://www.iridescencehealing.com/breath-yoga  
**Primary intent:** breathwork New Orleans  
**Secondary terms:** Kundalini Yoga New Orleans, private yoga New Orleans, meditation New Orleans, private meditation, somatic breathwork, restorative yoga  
**Offering records:** Private Breathwork & Yoga, Private Meditation, Kundalini Yoga, Group Breath & Yoga, Kundalini Yoga at Spyre

### `/self-love-mentoring` — Public/indexable

**Title:** Self-Love & Spiritual Mentoring | Iridescence Healing NOLA  
**Description:** A six-week self-love mentoring journey with Met in New Orleans or on Zoom. Explore meditation, breathwork, personal growth and intuitive spiritual guidance.  
**Canonical / og:url:** https://www.iridescencehealing.com/self-love-mentoring  
**Primary intent:** self-love mentorship  
**Secondary terms:** spiritual mentorship New Orleans, online spiritual mentorship, holistic wellness mentoring, personal growth mentorship  
**Offering records:** Six-Week Self-Love Mentoring

### `/cacao-ceremonies` — Public/indexable

**Title:** Cacao Ceremonies & Cacao Kits | Iridescence Healing NOLA  
**Description:** Explore couples and private cacao ceremonies in New Orleans with Met, plus the Iridescence Cacao Starter Kit: ceremonial cacao sourced from Costa Rica.  
**Canonical / og:url:** https://www.iridescencehealing.com/cacao-ceremonies  
**Primary intent:** cacao ceremony New Orleans  
**Secondary terms:** couples cacao ceremonies, private cacao ceremonies, ceremonial cacao for sale, Iridescence Cacao, heart-opening ceremonies  
**Offering records:** Couples Cacao Ceremony, Private Cacao Ceremonies, Retreat Cacao Ceremonies

### `/packages` — Public/indexable

**Title:** Reiki & Wellness Session Packages | Iridescence Healing  
**Description:** Book four-session Reiki, breath and sound packages with a 10% discount. Explore 60- and 90-minute sessions in Uptown New Orleans or virtually.  
**Canonical / og:url:** https://www.iridescencehealing.com/packages  
**Primary intent:** wellness session packages New Orleans  
**Secondary terms:** Reiki packages, sound healing packages, virtual healing sessions  
**Offering records:** Four 60-min Sessions, Four 90-min Sessions, Custom Package

### `/experience-design` — Public/indexable

**Title:** Wellness Experience Design | Iridescence Healing NOLA  
**Description:** Bespoke wellness experience design for hotels, retreats and corporate teams. Met creates sound, breath and meditation experiences and hospitality programming.  
**Canonical / og:url:** https://www.iridescencehealing.com/experience-design  
**Primary intent:** wellness experience design  
**Secondary terms:** hotel wellness experiences New Orleans, corporate wellness New Orleans, luxury wellness experiences, wellness concierge, guest journey development, private wellness gatherings  
**Offering records:** Wellness Experience Design, Guest Journey Development, Signature Wellness Programming, Luxury Hospitality Consulting, Retreat Design & Facilitation, Sound, Breath & Meditation Experiences, Staff Training & Facilitation, Creative Wellness Partnerships, Corporate & Luxury Wellness Experiences

### `/wedding-bridal-experiences` — Public/indexable

**Title:** Wedding & Bridal Wellness NOLA | Iridescence Healing  
**Description:** Wedding wellness in New Orleans: bridal blessings, bachelorette sound baths, couples cacao, bachelor breathwork, men’s circles and restorative wedding rituals.  
**Canonical / og:url:** https://www.iridescencehealing.com/wedding-bridal-experiences  
**Primary intent:** wedding wellness New Orleans  
**Secondary terms:** bridal blessing ceremonies, bachelorette sound baths, unique bachelorette activities New Orleans, bachelor party breathwork, men’s circles New Orleans, wedding morning yoga, destination wedding wellness  
**Offering records:** Bridal Blessing Ceremony, Couples’ Connection Ceremony, Wedding Morning Ritual, Bachelorette Wellness Experience, Bachelor Breathwork Experience, Men’s Connection Circle, Post-Wedding Reset, Bespoke Wedding Experiences

### `/retreats` — Public/indexable

**Title:** Yoga & Wellness Retreats: Turkey & Costa Rica | Iridescence Healing  
**Description:** Explore Whispers of the Ancient Shores in Alaçatı, Resonance & Remembrance in Istanbul and Cappadocia, and private Oneness retreats in Costa Rica.  
**Canonical / og:url:** https://www.iridescencehealing.com/retreats  
**Primary intent:** yoga retreats Turkey  
**Secondary terms:** wellness retreats Turkey, wellness retreats Alaçatı, Istanbul Cappadocia retreat, spiritual retreats Costa Rica, international wellness retreats  
**Offering records:** Whispers of the Ancient Shores, Resonance & Remembrance, 4-Day Oneness Spiritual Emergence Retreat

### `/events` — Public/indexable

**Title:** New Orleans Wellness Events & Circles | Iridescence Healing  
**Description:** Join Met’s January breathwork and Cacao + Heart Circle, weekly Kundalini yoga at Spyre, or enquire about private sound, cacao and wellness gatherings.  
**Canonical / og:url:** https://www.iridescencehealing.com/events  
**Primary intent:** wellness events New Orleans  
**Secondary terms:** cacao ceremony events, breathwork events New Orleans, Kundalini yoga Spyre, private wellness events  
**Offering records:** Private Wellness Events

### `/reviews` — Public/indexable

**Title:** Reiki & Sound Healing Client Reviews | Iridescence Healing  
**Description:** Read client experiences of Reiki, sound healing, breathwork and intuitive guidance with Met at Iridescence Healing in Uptown New Orleans.  
**Canonical / og:url:** https://www.iridescencehealing.com/reviews  
**Primary intent:** Iridescence Healing reviews  
**Secondary terms:** Reiki New Orleans reviews, sound healing client experiences  
**Offering records:** Business, collection or utility information; no invented offering

### `/quiz` — Public/indexable

**Title:** Find Your Healing Path | Iridescence Healing Quiz  
**Description:** Discover which Iridescence Healing practice may suit you: Reiki, sound, cacao, breathwork or mentoring. Take the short quiz and explore your next step.  
**Canonical / og:url:** https://www.iridescencehealing.com/quiz  
**Primary intent:** Iridescence Healing quiz  
**Secondary terms:** find a healing session, Reiki or breathwork  
**Offering records:** Business, collection or utility information; no invented offering

### `/book` — Public/indexable

**Title:** Book Sessions & Gift Vouchers | Iridescence Healing NOLA  
**Description:** Book Reiki, sound, breathwork and yoga sessions in New Orleans. Purchase 60- or 90-minute gift vouchers, or enquire about a private wellness experience.  
**Canonical / og:url:** https://www.iridescencehealing.com/book  
**Primary intent:** book healing sessions New Orleans  
**Secondary terms:** wellness gift vouchers, Reiki gift certificate, sound healing gift voucher, wellness experience consultant  
**Offering records:** 60-minute Gift Voucher, 90-minute Gift Voucher, Wellness Experience Designer & Consultant

### `/contact` — Public/indexable

**Title:** Contact Iridescence Healing | Uptown New Orleans  
**Description:** Contact Met Salih for Reiki, sound healing, breathwork, cacao and bespoke wellness experiences in Uptown New Orleans. Book a session or ask a question.  
**Canonical / og:url:** https://www.iridescencehealing.com/contact  
**Primary intent:** contact Iridescence Healing  
**Secondary terms:** Reiki Uptown New Orleans, private group wellness enquiries  
**Offering records:** Business, collection or utility information; no invented offering

### `/meditation` — Existing redirect, excluded from sitemap

**Title:** Meditation & Breathwork | Iridescence Healing  
**Description:** Explore private meditation, breathwork and Kundalini yoga with Met in New Orleans or online. This existing address leads to the Breath & Yoga page.  
**Canonical / og:url:** https://www.iridescencehealing.com/meditation  
**Primary intent:** meditation New Orleans  
**Secondary terms:** guided meditation New Orleans  
**Offering records:** Business, collection or utility information; no invented offering

### `/thanks` — Utility/admin: noindex, excluded from sitemap

**Title:** Thank You | Iridescence Healing  
**Description:** Thank you for contacting Iridescence Healing. Met will be in touch about your request.  
**Canonical / og:url:** https://www.iridescencehealing.com/thanks  
**Primary intent:** No organic acquisition target  
**Secondary terms:** None  
**Offering records:** Business, collection or utility information; no invented offering

### `/unsubscribe` — Utility/admin: noindex, excluded from sitemap

**Title:** Email Preferences | Iridescence Healing  
**Description:** Manage your Iridescence Healing email subscription.  
**Canonical / og:url:** https://www.iridescencehealing.com/unsubscribe  
**Primary intent:** No organic acquisition target  
**Secondary terms:** None  
**Offering records:** Business, collection or utility information; no invented offering

### `/admin/newsletter` — Utility/admin: noindex, excluded from sitemap

**Title:** Compose Newsletter | Iridescence Healing  
**Description:** Private newsletter management for Iridescence Healing.  
**Canonical / og:url:** https://www.iridescencehealing.com/admin/newsletter  
**Primary intent:** No organic acquisition target  
**Secondary terms:** None  
**Offering records:** Business, collection or utility information; no invented offering

### `/admin/test-email` — Utility/admin: noindex, excluded from sitemap

**Title:** Send Test Email | Iridescence Healing  
**Description:** Private transactional email testing for Iridescence Healing.  
**Canonical / og:url:** https://www.iridescencehealing.com/admin/test-email  
**Primary intent:** No organic acquisition target  
**Secondary terms:** None  
**Offering records:** Business, collection or utility information; no invented offering

## Offering-level coverage within shared pages

These do not become new pages or hidden keyword paragraphs:

| Existing page | Offering / experience | Supporting search intent |
|---|---|---|
| Crystal Reiki & Sound | Student, private 60/90-minute, group and retreat/venue sessions | student Reiki; private Reiki; Reiki and sound healing; group energy healing; private venue sound healing |
| Sound Bath | Private, group, couples, weddings, retreats and corporate sound journeys | private sound baths; couples sound healing; group sound baths; corporate sound bath |
| Resonance Reset | 90–120-minute signature session and three-session journey | The Resonance Reset; intuitive somatic release; somatic breathwork; nervous system reset |
| Breath & Yoga | Private breathwork, meditation, Kundalini, group sessions and Saturday Spyre class | breathwork New Orleans; private meditation; Kundalini yoga New Orleans; private group yoga |
| Breath & Yoga / founder profile | Existing Hatha, restorative and children’s yoga qualifications | private yoga; restorative yoga; Hatha yoga — qualifications, not invented standalone products |
| Self-Love Mentoring | Six-week, in-person and Zoom journey | spiritual mentorship; self-love mentorship; online spiritual mentorship; personal growth guidance |
| Cacao | Couples, private and retreat ceremonies | couples cacao ceremony; private cacao ceremony; ceremonial cacao New Orleans |
| Cacao | Iridescence Cacao Starter Kit | ceremonial cacao for sale; Iridescence Cacao; cacao starter kit |
| Packages | Four 60-minute, four 90-minute and custom bundles | Reiki packages; wellness session packages; virtual healing sessions |
| Wedding & Bridal | Bridal Blessing Ceremony | bridal blessing ceremony; bridal sound baths |
| Wedding & Bridal | Couples’ Connection Ceremony | couples cacao ceremonies; couples connection rituals |
| Wedding & Bridal | Wedding Morning Ritual | wedding morning yoga; wedding meditation |
| Wedding & Bridal | Bachelorette Wellness Experience | bachelorette sound baths; unique bachelorette activities New Orleans |
| Wedding & Bridal | Bachelor Breathwork Experience | bachelor party breathwork; alternative bachelor experiences |
| Wedding & Bridal | Men’s Connection Circle | men’s circles New Orleans; groom wellness experiences |
| Wedding & Bridal | Post-Wedding Reset | post-wedding wellness; restorative yoga; wedding Reiki |
| Wedding & Bridal | Bespoke venue/hotel/residence experiences and planner partnerships | destination wedding wellness; wedding planner wellness; private group wellness |
| Experience Design | Wellness design, guest journeys and signature programming | wellness experience design; hotel wellness experiences; wellness concierge |
| Experience Design | Luxury consulting, retreat facilitation, staff training and creative partnerships | hospitality wellness consulting; retreat design; wellness staff training |
| Experience Design | Sound, breath, meditation and corporate/luxury experiences | corporate wellness New Orleans; wellness team building; corporate meditation and breathwork |
| Retreats | Whispers of the Ancient Shores, Alaçatı | yoga retreats Turkey; wellness retreats Alaçatı; Aegean wellness retreat |
| Retreats | Resonance & Remembrance, Istanbul & Cappadocia | Istanbul Cappadocia wellness retreat; spiritual retreats Turkey |
| Retreats | Private four-day Oneness Spiritual Emergence, Costa Rica | spiritual retreats Costa Rica; private wellness retreat |
| Events | January virtual breathwork and local Cacao + Heart Circle | online breathwork event; cacao ceremony events New Orleans |
| Events / Breath & Yoga | Weekly Kundalini at Spyre | Kundalini yoga Spyre; Saturday yoga New Orleans |
| Events | Private events | private wellness gatherings; sound healing events; private cacao circles |
| Book | 60/90-minute gift vouchers and existing virtual booking choices | Reiki gift certificate; sound healing gift voucher; virtual Reiki sessions |
| Book | Wellness Experience Designer & Consultant | private event wellness consultant; hotel and corporate wellness programming |

Ecstatic dance is only assigned to the existing Alaçatı retreat itinerary. No New Orleans ecstatic-dance event, in-room service, medical treatment or additional standalone offering was fabricated merely to target a suggested keyword.

## Keyword evidence — Semrush, US market

Two Semrush comparisons researched 57 exact phrases across the site’s categories. Counts are estimated US monthly Google searches, **not actual visits**. Missing volume or difficulty means unknown. A reported zero may still hide small demand; a zero difficulty score is not a ranking guarantee. Broad national terms are supporting context, not substitutes for locally converting enquiries. The highest practical local priorities remain Reiki and sound baths, followed by breathwork and meditation.

| Exact phrase | Estimated US searches/month | Estimated difficulty /100 |
|---|---:|---:|
| reiki new orleans | 90 | 26 |
| sound healing new orleans | 0 | 0 |
| sound bath new orleans | 90 | 8 |
| breathwork new orleans | 20 | 0 |
| kundalini yoga new orleans | 20 | 0 |
| private yoga new orleans | 10 | 0 |
| cacao ceremony new orleans | Unknown | Unknown |
| spiritual mentorship | 210 | 11 |
| wellness retreats turkey | 40 | 0 |
| yoga retreats turkey | 70 | 8 |
| bachelorette wellness new orleans | Unknown | Unknown |
| corporate wellness new orleans | Unknown | Unknown |
| ceremonial cacao | 5400 | 13 |
| private sound bath | 90 | 9 |
| meditation new orleans | 70 | 9 |
| wedding wellness | 20 | 0 |
| energy healing new orleans | 20 | 0 |
| reiki master new orleans | 20 | 0 |
| private reiki sessions | Unknown | Unknown |
| reiki and sound healing | 140 | 9 |
| private sound baths | 10 | 0 |
| group sound healing | 20 | 0 |
| crystal singing bowl sound bath | 30 | 0 |
| corporate sound bath | 50 | 0 |
| couples sound healing | 40 | 0 |
| somatic breathwork | 3600 | 23 |
| somatic healing new orleans | Unknown | Unknown |
| nervous system regulation | 8100 | 36 |
| private meditation sessions | 20 | 0 |
| corporate yoga | 170 | 10 |
| hotel yoga | 110 | 3 |
| private group yoga | 20 | 0 |
| couples cacao ceremony | Unknown | Unknown |
| private cacao ceremony | 20 | 0 |
| iridescence cacao | Unknown | Unknown |
| self love mentorship | Unknown | Unknown |
| holistic wellness mentoring | Unknown | Unknown |
| online spiritual mentorship | Unknown | Unknown |
| bridal blessing ceremony | 20 | 0 |
| bridal sound bath | Unknown | Unknown |
| bachelorette sound bath | Unknown | Unknown |
| unique bachelorette activities new orleans | Unknown | Unknown |
| bachelor party breathwork | Unknown | Unknown |
| mens circles new orleans | Unknown | Unknown |
| wedding morning yoga | 0 | 0 |
| post wedding wellness | Unknown | Unknown |
| wellness experience design | Unknown | Unknown |
| bespoke wellness experiences | Unknown | Unknown |
| private wellness gatherings | Unknown | Unknown |
| luxury private wellness | 0 | 0 |
| wellness team building | 20 | 0 |
| wellness retreats alacati | Unknown | Unknown |
| yoga retreat cappadocia | Unknown | Unknown |
| spiritual retreats costa rica | 110 | 20 |
| ecstatic dance new orleans | 20 | 0 |
| wellness gift vouchers | Unknown | Unknown |
| reiki gift certificate | 20 | 0 |

No new SEO topics or pages were proposed from these samples; keyword mapping stays within existing offerings. Missing metrics for bespoke wedding/concierge experiences are weak evidence, not evidence that those services lack customers.

## Technical, local and AI-search improvements implemented

1. **Metadata:** Unique title and description on every content route, matching Open Graph and Twitter title/description, explicit social card type and self-referencing URL. Page-specific tags are not inherited from the root.
2. **Canonical identity:** Every leaf identifies `https://www.iridescencehealing.com` plus its own path. Booking query variants identify the base booking page rather than create new search pages. Working image-proxy URLs retain their Lovable asset origin, so branded-domain photo delivery is not broken.
3. **Business schema:** One connected Organization/LocalBusiness/HealthAndBeautyBusiness identity with exact business name, full confirmed studio address, confirmed telephone and existing contact email. Removed the unsupported geographic coordinate, empty phone and nonexistent image. Did not invent opening hours or ratings.
4. **Founder schema:** Mehtap (Met) Salih linked to the business, existing about page and founder Instagram. Only qualifications displayed on the current about page are represented. No inconsistent years-of-experience figure is asserted.
5. **Offerings:** Individual Service records on existing multi-offering pages; supported Offer prices for student/private/group Reiki, private/group breath & yoga, Resonance Reset, six-week mentoring, couples cacao, packages and Istanbul/Cappadocia. No deposit amount, unavailable prices, fictitious inventory or reviews were invented.
6. **Events:** Dated Event records for January 6 virtual breathwork, January 13 Cacao + Heart Circle (both 6:30 PM New Orleans time), and June 1–7, 2027 Alaçatı retreat. The private local event’s withheld venue address was not replaced with the studio address. The recurring Spyre class is described as a Service rather than an invented finite calendar.
7. **Product:** Iridescence Cacao Starter Kit Product with its displayed $22 USD offer and shipping-excluded description. No invented shipping cost, product reviews or availability declaration.
8. **Page relationships:** WebSite, AboutPage/ContactPage/CollectionPage/WebPage and BreadcrumbList records connect existing pages to the same business identity. Breadcrumbs are machine-readable only, not a new visible section.
9. **Sitemap:** Existing implementation preserved. Official-domain URLs now cover all 20 indexable pages, including both missing experience pages; existing redirect and utility/admin pages are excluded. XML served HTTP 200 and exactly matched the public page inventory. No invented lastmod dates were added. Existing one-hour sitemap caching remains unchanged.
10. **Crawlers:** Preserved existing wildcard Allow rule and `/thanks` restriction. Updated only the sitemap origin in robots.txt. Google, Bing and AI crawlers are not globally blocked. Internal newsletter/test tools now explicitly say noindex; unsubscribe and thank-you exclusions remain.
11. **Site icon:** Added a 64×64 padded PNG made from the existing logo and linked it in the head. No replacement branding or generated logo.
12. **Social image:** Wedding sharing uses the same visible cover photograph in a dedicated 1200×630 rendition, about 241 KB rather than 751 KB. The displayed photograph is unchanged. Both image tags point to the same working absolute URL at the leaf only. Other bundled images have no fabricated absolute tags; existing hosting-generated previews remain in place.
13. **Loading:** Added an early preload for the existing wedding cover without replacing it; retained existing lazy loading, dimensions, fonts and font preconnections elsewhere. All visible image sources and quality are preserved.
14. **AI discovery:** Retained already-working SSR and the platform’s markdown rendering for AI visitors; improved factual entity relationships, service records and publicly accessible metadata. Existing llms.txt was preserved; that proposed format does not guarantee ChatGPT or other AI recommendations.

No deployment architecture was replaced. The repository uses TanStack Start with the existing Cloudflare-compatible server rendering setup, not a static-only HTML shell. No plugins, booking functions, authentication, payment handlers or hosting settings were changed.

## Validation results and limits

- All 25 existing addresses were exercised in the browser; 20 public pages expose meaningful headings and unique metadata directly in server-delivered HTML without requiring JavaScript.
- Canonical/description counts verified: one each on every rendered leaf. Legacy HTML meta-keyword tags are absent.
- All JSON-LD blocks parsed as valid JSON and use the expected schema context/types. Identity, address, telephone, founder, concrete dates, couples-cacao offer and sitemap exclusions are covered by automated tests. Eleven tests passed.
- This is syntax, factual and local-rendering validation, **not a Google Rich Results Test certification**. After publishing, Google’s test and Schema.org Validator should inspect the public URLs. A withheld event venue/online meeting URL, unnamed retreat hotel, absent product image/stock information or incomplete optional rich-result fields may produce eligibility warnings; these must not be filled with invented data.
- Core Web Vitals field data and real-user mobile performance were not available. No claim is made that LCP, INP or CLS now passes Google thresholds. The only image compression was the share-only rendition; no displayed photograph was recompressed.
- No Search Console account was accessible, so Google indexing, canonical selection, crawl history, manual actions, clicks and impressions are unknown. The initial crawlability scan is not proof of indexing or ranking.
- GA4 and Bing verification tags were not found in source/public homepage HTML. DNS-based verification or external integrations may still exist; their absence from HTML is not proof that ownership is unverified. No duplicate tracking code was added.
- Google Business Profile access was unavailable; listing details, ownership and recent performance were not changed or re-verified in this task.

## Manual actions needed

1. **Publish these changes.** The live URL still serves the last published version; editor edits only reach the public site with the next publish. Confirm the branded domain’s deployment receives that release too if its external GitHub/Cloudflare setup is separately managed.
2. **Connect/verify Google Search Console** for the official domain (prefer the domain property for `iridescencehealing.com`) using Google’s actual ownership verification instructions. Connect it to this project to make indexing/performance checks available.
3. **Submit** `https://www.iridescencehealing.com/sitemap.xml` in Search Console after publishing, then inspect and request indexing for the homepage, Reiki, Sound Bath, Sound Healing, wedding and experience-design pages. Submit the sitemap in Bing Webmaster Tools as well.
4. **Domain consistency:** In the externally managed hosting settings, arrange permanent redirects from HTTP/non-www to HTTPS/www and, if desired, from the duplicate hosted origin to the official domain. Do not redirect or break `/__l5e/` media delivery. Confirm hostname ownership first. The application’s canonicals are ready, but redirects have not been configured here.
5. **Analytics:** Supply the real GA4 measurement ID if GA4 is wanted and not already present externally. Check existing tracking first to avoid duplication. Use measured first-time enquiries/bookings, not estimated keyword traffic, as the success measure.
6. **Google Business Profile:** Verify the listing’s business name, studio address/suite, telephone, website and booking link against the confirmed details; maintain genuine review requests and current photos. No review count/rating was fabricated into schema.
7. **Rescan:** Use “Rescan” in SEO & AI search after publishing for immediate scanner confirmation; validate representative public pages in Google Rich Results Test and Schema.org Validator.

## Issues requiring separate permission — not changed

- **Istanbul/Cappadocia year inconsistency:** Visible retreat headings and investment copy still say June 9–15, 2026, while the previously confirmed year and flyer are 2027. Your preservation instruction prohibits changing the visible wording here. The retreat is retained as a Service with its genuine $4,200 price, but no conflicting dated Event record was created. Correct the visible year only with approval.
- **Experience figure inconsistency:** About displays 17+ years, experience design says over 20 years, and the new brief requests 19+. No single years figure was added to schema or new metadata. Please confirm the wording before any visible correction.
- **Alaçatı price consistency:** The intro still says “From $2,800” while that displayed tier’s November 1, 2026 deadline has passed. Tier tables remain untouched, and no current fixed price/deposit amount was invented in the Event record.
- **Visible contact consistency:** The retreat contact shows a different phone from the studio telephone supplied in this brief. The confirmed business number is used only for the business identity, not substituted for retreat contacts.
- **Existing gift-voucher payment behavior:** The form’s existing download readiness is not independent proof of Stripe payment. Payment verification is outside SEO and was deliberately left untouched; review separately if you want payment-gated downloads audited.
- **Current copy constrains rankings:** Distinct existing pages are preserved, even where Reiki and sound content overlap. Different metadata helps signal intent but does not eliminate overlap or force Google to rank all pages. More substantive differentiation, new neighbourhood pages, FAQ sections or new local landing pages would require explicit permission.
- **llms.txt:** Existing file does not list the newer wedding, experience-design and local SEO pages. Updating this optional directory can be requested separately; it is not a standardized AI ranking mechanism.

## Further growth recommendations — not implemented

Focus first on **new local clients**, not repeat-client email invitations: improve genuine local citations, strengthen relevant hotel/wedding-planner/wellness partner introductions, earn real client reviews, and monitor first-time bookings by service in Search Console/analytics. Use the existing local Reiki and Sound Bath pages as primary acquisition destinations. National informational terms such as nervous-system regulation are broader and less directly converting than local service searches.

Any future visible copy changes, additional pages, navigation changes, image replacement, paid campaigns, outreach or scheduling require their own approval. No such actions were taken.
