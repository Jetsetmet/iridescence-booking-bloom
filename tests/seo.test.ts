import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { siteSchema, pageSchemas, eventSchemas, SITE_URL } from '../src/lib/seo';

test('Business identity uses the confirmed official name and domain', () => {
  const business = siteSchema['@graph'].find(node => node['@id'] === `${SITE_URL}/#business`);
  assert.equal(business?.name, 'Iridescence Healing');
  assert.equal(business?.url, 'https://www.iridescencehealing.com/');
});
test('Business address matches the confirmed New Orleans studio', () => {
  const business = siteSchema['@graph'].find(node => 'address' in node);
  assert.deepEqual(business?.address, { '@type': 'PostalAddress', streetAddress: '4932 Prytania Street, Suite D', addressLocality: 'New Orleans', addressRegion: 'LA', postalCode: '70115', addressCountry: 'US' });
});
test('Business phone matches Met’s confirmed telephone', () => {
  assert.equal(siteSchema['@graph'].find(node => 'telephone' in node)?.telephone, '+1-323-348-8441');
});
test('Founder identity uses the confirmed full name', () => {
  assert.equal(siteSchema['@graph'].find(node => node['@type'] === 'Person')?.name, 'Mehtap (Met) Salih');
});
test('Virtual January breathwork starts January 6 at 6:30 PM New Orleans time', () => {
  const schemas = eventSchemas([{ title: 'Virtual "Open Your Heart" Breathwork Journey', blurb: '', price: '$25', payUrl: 'https://buy.stripe.com/bJe9AU0xMc9G7388TR1Jm0j' }]);
  assert.equal(schemas[0]?.['startDate'], '2027-01-06T18:30:00-06:00');
});
test('Cacao January circle starts January 13 at 6:30 PM New Orleans time', () => {
  const schemas = eventSchemas([{ title: 'Cacao + Heart Circle', blurb: '', price: '$40', payUrl: 'https://buy.stripe.com/00w00kcgu7Tq1IO5HF1Jm0k' }]);
  assert.equal(schemas[0]?.['startDate'], '2027-01-13T18:30:00-06:00');
});
test('Couples cacao schema retains the $390 and 110-minute offer', () => {
  const service = pageSchemas('/cacao-ceremonies').find(node => node['name'] === 'Couples Cacao Ceremony');
  assert.deepEqual(service?.['offers'], [{ '@type': 'Offer', priceCurrency: 'USD', price: 390, description: '110-minute couples ceremony', url: 'https://www.iridescencehealing.com/cacao-ceremonies', seller: { '@id': 'https://www.iridescencehealing.com/#business' } }]);
});
test('Alaçatı retreat schema retains the confirmed June 1–7, 2027 dates', () => {
  const event = pageSchemas('/retreats').find(node => node['@type'] === 'Event');
  assert.equal(event?.['startDate'], '2027-06-01');
  assert.equal(event?.['endDate'], '2027-06-07');
});
test('Sitemap includes both new public experience pages but not redirected meditation or internal pages', () => {
  const source = readFileSync(new URL('../src/routes/sitemap[.]xml.ts', import.meta.url), 'utf8');
  const paths = [...source.matchAll(/path: "([^"]+)"/g)].map(match => match[1]);
  assert.ok(paths.includes('/wedding-bridal-experiences'));
  assert.ok(paths.includes('/experience-design'));
  assert.ok(!paths.includes('/meditation'));
  assert.ok(!paths.some(path => path?.startsWith('/admin') || path === '/thanks' || path === '/unsubscribe'));
});
test('Wedding page lists all seven visible experiences in structured data', () => {
  const names = pageSchemas('/wedding-bridal-experiences').filter(n => n['@type'] === 'Service').map(n => n['name']);
  for (const n of ['Bridal Blessing Ceremony', 'Couples’ Connection Ceremony', 'Wedding Morning Ritual', 'Bachelorette Wellness Experience', 'Bachelor Breathwork Experience', 'Men’s Connection Circle', 'Post-Wedding Reset']) assert.ok(names.includes(n), n);
});
