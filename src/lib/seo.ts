import pageData from './seo-data.json';
import weddingShare from '../assets/wedding-share.jpg.asset.json';

export const SITE_URL = 'https://www.iridescencehealing.com';
export const BUSINESS_ID = `${SITE_URL}/#business`;
const PERSON_ID = `${SITE_URL}/#founder`;
const WEBSITE_ID = `${SITE_URL}/#website`;
type Schema = Record<string, unknown>;
type ServiceData = { name: string; serviceType?: string; description?: string; offers?: { price: number; description: string }[] };
type PageData = { title: string; description: string; socialTitle?: string; socialDescription?: string; indexable: boolean; services: ServiceData[] };
const pages: Record<string, PageData> = pageData;
const city = { '@type': 'City', name: 'New Orleans' };

export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness', 'HealthAndBeautyBusiness'], '@id': BUSINESS_ID,
      name: 'Iridescence Healing', url: `${SITE_URL}/`, telephone: '+1-323-348-8441',
      email: 'met@iridescencehealing.com',
      description: 'Reiki, sound healing, breathwork, yoga, meditation and cacao ceremonies in Uptown New Orleans.',
      address: { '@type': 'PostalAddress', streetAddress: '4932 Prytania Street, Suite D', addressLocality: 'New Orleans', addressRegion: 'LA', postalCode: '70115', addressCountry: 'US' },
      areaServed: city, founder: { '@id': PERSON_ID },
      sameAs: ['https://instagram.com/iridescence_healing'],
    },
    {
      '@type': 'Person', '@id': PERSON_ID, name: 'Mehtap (Met) Salih',
      alternateName: 'Met Salih', url: `${SITE_URL}/about`, worksFor: { '@id': BUSINESS_ID },
      jobTitle: 'Reiki Master, Sound Healer and Yoga Teacher',
      sameAs: ['https://www.instagram.com/jetsetmet/'],
      knowsAbout: ['Reiki', 'Sound healing', 'Cacao ceremonies', 'Kundalini yoga', 'Hatha yoga', 'Restorative yoga', 'Breathwork', 'Meditation', 'Wellness experience design'],
      hasCredential: ['Usui / Tibetan Reiki Ryoho Master', 'Holy Fire Karuna Master', 'Egyptian Sekhem-Seichim Reiki Master', 'Certified Sound Healer (CMA)'].map(name => ({ '@type': 'EducationalOccupationalCredential', name })),
    },
    { '@type': 'WebSite', '@id': WEBSITE_ID, name: 'Iridescence Healing', url: `${SITE_URL}/`, inLanguage: 'en-US', publisher: { '@id': BUSINESS_ID } },
  ],
};

export function pageSchemas(path: string): Schema[] {
  const page = pages[path];
  if (!page || !page.indexable) return [];
  const url = `${SITE_URL}${path}`;
  const services = page.services.map((service, index) => ({
    '@type': 'Service', '@id': `${url}#service-${index + 1}`, name: service.name,
    ...(service.serviceType ? { serviceType: service.serviceType } : {}),
    ...(service.description ? { description: service.description } : {}),
    url, provider: { '@id': BUSINESS_ID },
    ...(path !== '/retreats' ? { areaServed: city } : {}),
    ...(service.offers ? { offers: service.offers.map(offer => ({ '@type': 'Offer', priceCurrency: 'USD', price: offer.price, description: offer.description, url, seller: { '@id': BUSINESS_ID } })) } : {}),
  }));
  const webPage: Schema = {
    '@type': path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : ['/', '/offerings', '/events', '/retreats'].includes(path) ? 'CollectionPage' : 'WebPage',
    '@id': `${url}#webpage`, url, name: page.title, description: page.description,
    inLanguage: 'en-US', isPartOf: { '@id': WEBSITE_ID }, about: { '@id': BUSINESS_ID },
    ...(services.length ? { mainEntity: services.map(service => ({ '@id': service['@id'] })) } : {}),
  };
  const schema: Schema[] = [webPage, ...services];
  if (path === '/retreats') schema.push({
    '@type': 'Event', '@id': `${url}#whispers-event`,
    name: 'Whispers of the Ancient Shores',
    description: 'A Yoga & Sound Healing Retreat with Met Salih & Tara Loftis in Alaçatı, Türkiye.',
    startDate: '2027-06-01', endDate: '2027-06-07', url,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: 'Alaçatı, Türkiye', address: { '@type': 'PostalAddress', addressLocality: 'Alaçatı', addressCountry: 'TR' } },
    organizer: { '@id': BUSINESS_ID },
  });
  if (path !== '/') schema.push({
    '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Iridescence Healing', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: page.title.split('|')[0]?.trim() ?? page.title, item: url },
    ],
  });
  if (path === '/cacao-ceremonies') schema.push({
    '@type': 'Product', '@id': `${url}#cacao-starter-kit`, name: 'Iridescence Cacao Starter Kit',
    description: 'Ceremonial cacao sourced from a small family farm in Costa Rica, with preparation guidance. Ships from New Orleans.',
    brand: { '@type': 'Brand', name: 'Iridescence Cacao' }, url,
    offers: { '@type': 'Offer', price: 22, priceCurrency: 'USD', description: '$22 plus shipping', url, seller: { '@id': BUSINESS_ID } },
  });
  return schema;
}

type ListedEvent = { title: string; blurb: string; price: string; payUrl: string };
// Only confirmed, dated events are represented; recurring classes stay Services.
export function eventSchemas(events: ListedEvent[]): Schema[] {
  const dates: Record<string, string> = {
    'Virtual "Open Your Heart" Breathwork Journey': '2027-01-06T18:30:00-06:00',
    'Cacao + Heart Circle': '2027-01-13T18:30:00-06:00',
  };
  return events.flatMap(event => {
    const startDate = dates[event.title];
    if (!startDate) return [];
    const virtual = event.title.startsWith('Virtual');
    return [{
      '@type': 'Event', name: event.title, description: event.blurb,
      startDate, url: `${SITE_URL}/events`, organizer: { '@id': BUSINESS_ID },
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: virtual ? 'https://schema.org/OnlineEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode',
      // The physical event page withholds its venue address: do not publish the studio address as the event location.
      location: virtual ? { '@type': 'VirtualLocation', url: `${SITE_URL}/events` } : { '@type': 'Place', name: 'An intimate uptown sanctuary', address: { '@type': 'PostalAddress', addressLocality: 'New Orleans', addressRegion: 'LA', addressCountry: 'US' } },
      offers: { '@type': 'Offer', price: Number(event.price.replace('$', '')), priceCurrency: 'USD', url: event.payUrl },
    }];
  });
}

export function pageHead(path: string, options: { image?: string; extraSchema?: Schema[] } = {}) {
  const page = pages[path];
  if (!page) throw new Error(`Missing SEO configuration for ${path}`);
  const url = `${SITE_URL}${path}`;
  const meta = [
    { title: page.title }, { name: 'description', content: page.description },
    { property: 'og:title', content: page.socialTitle ?? page.title }, { property: 'og:description', content: page.socialDescription ?? page.description },
    { property: 'og:type', content: 'website' }, { property: 'og:url', content: url },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: page.socialTitle ?? page.title }, { name: 'twitter:description', content: page.socialDescription ?? page.description },
    { name: 'robots', content: page.indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow' },
  ];
  const image = path === '/wedding-bridal-experiences'
    ? new URL(weddingShare.url, 'https://iridescence-booking-bloom.lovable.app').href
    : options.image;
  if (image?.startsWith('https://')) meta.push({ property: 'og:image', content: image }, { property: 'og:image:alt', content: page.socialTitle ?? page.title }, { name: 'twitter:image', content: image });
  const graph = [...pageSchemas(path), ...(options.extraSchema ?? [])];
  return {
    meta, links: [{ rel: 'canonical', href: url }, ...(options.image ? [{ rel: 'preload', as: 'image', href: options.image }] : [])],
    scripts: graph.length ? [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }] : [],
  };
}
