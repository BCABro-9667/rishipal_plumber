import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig, type SiteConfig } from '../config/siteConfig';
import {
  buildMailtoEnquiryUrl,
  buildPlumberJsonLd,
  buildWhatsAppUrl,
  filterWorksByCategory,
  getActiveSocialLinks,
  getConfirmedLocalities,
  getEnabledServices,
  getFeaturedServicesRow,
  getNextSlideIndex,
  getOptimizedWorkImageVariants,
  getWorkFilterCategories,
  hasValidationErrors,
  isConfirmedProfileUrl,
  isValidExternalUrl,
  validateEnquiryForm,
} from './plumbingSite';

function cloneConfig(): SiteConfig {
  return JSON.parse(JSON.stringify(siteConfig)) as SiteConfig;
}

test('isValidExternalUrl rejects blanks, hashes, and invalid domains', () => {
  assert.equal(isValidExternalUrl(''), false);
  assert.equal(isValidExternalUrl('   '), false);
  assert.equal(isValidExternalUrl('#'), false);
  assert.equal(isValidExternalUrl('#contact'), false);
  assert.equal(isValidExternalUrl('facebook.com/rishipal'), false);
  assert.equal(isValidExternalUrl('javascript:alert(1)'), false);
  assert.equal(isValidExternalUrl('https://instagram.com/rishipalkashyap'), true);
  assert.equal(isValidExternalUrl('https://wa.me/918171763253'), true);
});

test('validateEnquiryForm catches missing required fields and accepts valid input', () => {
  const emptyErrors = validateEnquiryForm({
    name: ' ',
    locality: '',
    serviceId: '',
    description: 'tap',
  });
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.locality);
  assert.ok(emptyErrors.serviceId);
  assert.ok(emptyErrors.description);

  const validErrors = validateEnquiryForm({
    name: 'Amit Sharma',
    locality: 'Civil Lines',
    serviceId: 'toilet-flush-cistern',
    description: 'Water keeps running into the toilet.',
  });
  assert.equal(hasValidationErrors(validErrors), false);
});

test('buildWhatsAppUrl encodes exact Hindi/Hinglish draft and respects whatsapp enabled flag', () => {
  const url = buildWhatsAppUrl(siteConfig, {
    serviceTitle: 'Toilet flush and cistern repair',
    locality: 'Civil Lines',
    description: 'Flush handle stopped working & tank fills slowly',
    name: 'Amit Sharma',
  });

  assert.ok(url);
  assert.ok(url.startsWith('https://wa.me/918171763253?text='));

  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(
    decoded,
    'Namaste Rishipal ji, mujhe Toilet flush and cistern repair ke liye plumber chahiye. Meri locality Civil Lines, Bareilly hai. Problem: Flush handle stopped working & tank fills slowly. Mera naam Amit Sharma hai. Aap visit ke liye kab available hain?'
  );

  const disabledConfig = cloneConfig();
  disabledConfig.whatsapp.enabled = false;
  assert.equal(
    buildWhatsAppUrl(disabledConfig, {
      serviceTitle: 'Pipe leakage repair',
      locality: 'DD Puram',
      description: 'Under-sink pipe dripping',
      name: 'Neha',
    }),
    null
  );
});

test('buildMailtoEnquiryUrl builds encoded mailto fallback', () => {
  const mailto = buildMailtoEnquiryUrl(siteConfig, {
    serviceTitle: 'Pipe leakage repair',
    locality: 'Rajendra Nagar',
    description: 'Damp wall near kitchen pipe',
    name: 'Rohan',
  });
  assert.ok(mailto.startsWith('mailto:rishipal.plumber@gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('Rajendra Nagar')));
});

test('getActiveSocialLinks renders all configured platforms and filters invalid or disabled links', () => {
  const defaultLinks = getActiveSocialLinks(siteConfig);
  assert.deepEqual(
    defaultLinks.map((item) => item.key),
    [
      'whatsapp',
      'googleBusinessProfile',
      'instagram',
      'facebook',
      'youtube',
      'linkedin',
      'x',
    ]
  );

  const customConfig = cloneConfig();
  customConfig.whatsapp.enabled = false;
  customConfig.socialProfiles.facebook = '#';
  customConfig.socialProfiles.youtube = '';
  customConfig.socialProfiles.linkedin = '';
  customConfig.socialProfiles.x = '';
  customConfig.socialProfiles.instagram = 'https://instagram.com/rishipal.bareilly';
  customConfig.socialProfiles.googleBusinessProfile = 'https://maps.google.com/?cid=12345';

  const filteredLinks = getActiveSocialLinks(customConfig);
  assert.deepEqual(
    filteredLinks.map((item) => item.key),
    ['googleBusinessProfile', 'instagram']
  );
});

test('My Works filter categories and filtering work accurately', () => {
  const works = siteConfig.media.completedWorkGallery;
  const categories = getWorkFilterCategories(works);
  assert.equal(categories[0].id, 'all');
  assert.equal(categories[0].label, 'All Works');
  assert.equal(categories[1].id, 'borewell-hand-pump');
  assert.equal(categories[1].label, 'Borewell & Hand Pump');
  assert.equal(categories.length, 8);

  assert.equal(filterWorksByCategory(works, 'all').length, 7);
  const filteredBorewell = filterWorksByCategory(works, 'borewell-hand-pump');
  assert.equal(filteredBorewell.length, 1);
  assert.equal(filteredBorewell[0].id, 'work-borewell-handpump');
  const filteredTap = filterWorksByCategory(works, 'leaking-tap-mixer');
  assert.equal(filteredTap.length, 1);
  assert.equal(filteredTap[0].id, 'work-kitchen-mixer');
});

test('getEnabledServices, getFeaturedServicesRow, and getConfirmedLocalities reflect owner configuration', () => {
  const enabledServices = getEnabledServices(siteConfig);
  assert.equal(enabledServices.length, 9);
  assert.equal(enabledServices[0].id, 'borewell-hand-pump');
  assert.equal(enabledServices[enabledServices.length - 1].id, 'other-plumbing-work');
  assert.equal(enabledServices[enabledServices.length - 1].title, 'Other');

  const featuredRow = getFeaturedServicesRow(siteConfig);
  assert.equal(featuredRow.length, 8);
  assert.deepEqual(
    featuredRow.map((s) => s.id),
    [
      'borewell-hand-pump',
      'leaking-tap-mixer',
      'pipe-leakage',
      'bathroom-fittings',
      'toilet-flush-cistern',
      'kitchen-sink-drain',
      'water-tank-motor',
      'geyser-hot-water',
    ]
  );
  assert.equal(featuredRow[0].title, 'Borewell & Hand Pump Installation');
  assert.equal(featuredRow[0].ctaLabel, 'Enquire for installation');
  assert.equal(
    featuredRow.some((service) => service.id === 'other-plumbing-work'),
    false
  );
  assert.equal(
    featuredRow.every((service) => Boolean(service.imageSrc && service.imageSrc.trim().length > 0)),
    true
  );
  assert.deepEqual(getConfirmedLocalities(siteConfig), []);

  const customConfig = cloneConfig();
  customConfig.services[0].enabled = false;
  customConfig.localities.confirmed = ['Civil Lines', ' ', 'Rajendra Nagar'];

  assert.equal(getEnabledServices(customConfig).length, 8);
  assert.equal(getFeaturedServicesRow(customConfig).length, 7);
  assert.deepEqual(getConfirmedLocalities(customConfig), [
    'Civil Lines',
    'Rajendra Nagar',
  ]);
});

test('buildWhatsAppUrl supports Borewell & Hand Pump Installation and Other dropdown options', () => {
  const borewellUrl = buildWhatsAppUrl(siteConfig, {
    serviceTitle: 'Borewell & Hand Pump Installation',
    locality: 'Mahanagar',
    description: 'New submersible motor and hand pump fitting needed',
    name: 'Vikas',
  });
  assert.ok(borewellUrl);
  assert.ok(
    decodeURIComponent(borewellUrl.split('?text=')[1]).includes(
      'Borewell & Hand Pump Installation'
    )
  );
});

test('buildPlumberJsonLd outputs Schema.org @graph with WebSite, Plumber, OfferCatalog, FAQPage and omits unconfirmed fields', () => {
  const baseLd = buildPlumberJsonLd(siteConfig);
  const graph = baseLd['@graph'] as Array<Record<string, unknown>>;
  assert.ok(Array.isArray(graph));

  const plumber = graph.find((node) => node['@type'] === 'Plumber');
  const website = graph.find((node) => node['@type'] === 'WebSite');
  const faqPage = graph.find((node) => node['@type'] === 'FAQPage');

  assert.ok(plumber);
  assert.ok(website);
  assert.ok(faqPage);
  assert.equal(plumber['@id'], 'https://rishipalkashyap.in/#plumber');
  assert.equal(plumber.name, 'Rishipal Kashyap');
  assert.equal(plumber.telephone, '+918171763253');
  assert.equal(plumber.email, 'rishipal.plumber@gmail.com');
  assert.equal('address' in plumber, false);
  assert.equal('openingHours' in plumber, false);
  assert.equal('aggregateRating' in plumber, false);
  // Placeholder root social URLs should NOT be emitted in JSON-LD sameAs
  assert.equal('sameAs' in plumber, false);

  const catalog = plumber.hasOfferCatalog as {
    itemListElement: Array<{ itemOffered: { name: string } }>;
  };
  assert.equal(catalog.itemListElement.length, 8);
  assert.equal(
    catalog.itemListElement[0].itemOffered.name,
    'Borewell & Hand Pump Installation'
  );
  assert.equal(
    catalog.itemListElement.some((item) => item.itemOffered.name === 'Other'),
    false
  );
  const faqEntities = faqPage.mainEntity as unknown[];
  assert.equal(faqEntities.length, siteConfig.faqs.length);

  const populatedConfig = cloneConfig();
  populatedConfig.localities.confirmed = ['Civil Lines', 'DD Puram'];
  populatedConfig.business.streetAddress = 'Shop 4, Station Road';
  populatedConfig.business.postalCode = '243001';
  populatedConfig.business.openingHours = ['Mo-Su 08:00-20:00'];
  populatedConfig.socialProfiles.instagram = 'https://www.instagram.com/rishipal.bareilly/';

  const richLd = buildPlumberJsonLd(populatedConfig);
  const richGraph = richLd['@graph'] as Array<Record<string, unknown>>;
  const richPlumber = richGraph.find((node) => node['@type'] === 'Plumber')!;
  assert.ok(Array.isArray(richPlumber.areaServed));
  assert.ok(richPlumber.address);
  assert.ok(richPlumber.openingHours);
  assert.deepEqual(richPlumber.sameAs, ['https://www.instagram.com/rishipal.bareilly/']);
});

test('isConfirmedProfileUrl filters out root social homepages and generic city map links', () => {
  assert.equal(isConfirmedProfileUrl('https://www.instagram.com/'), false);
  assert.equal(isConfirmedProfileUrl('https://www.facebook.com/'), false);
  assert.equal(isConfirmedProfileUrl('https://www.google.com/maps/place/Bareilly,+Uttar+Pradesh/'), false);
  assert.equal(isConfirmedProfileUrl('https://www.instagram.com/rishipalkashyap.plumber/'), true);
  assert.equal(isConfirmedProfileUrl('https://maps.google.com/?cid=123456'), true);
});

test('getOptimizedWorkImageVariants maps /src/assets/images JPGs to WebP srcset variants', () => {
  const variants = getOptimizedWorkImageVariants(
    '/src/assets/images/work_kitchen_mixer_tap_1796782944394.jpg'
  );
  assert.ok(variants);
  assert.equal(
    variants.webp480,
    '/assets/optimized/works/work_kitchen_mixer_tap_1796782944394-480w.webp'
  );
  assert.equal(getOptimizedWorkImageVariants('/assets/aistudio/logo.png'), null);
});

test('getNextSlideIndex wraps cleanly forwards and backwards', () => {
  assert.equal(getNextSlideIndex(0, 1, 4), 1);
  assert.equal(getNextSlideIndex(3, 1, 4), 0);
  assert.equal(getNextSlideIndex(0, -1, 4), 3);
  assert.equal(getNextSlideIndex(2, -1, 4), 1);
  assert.equal(getNextSlideIndex(0, 1, 0), 0);
});
