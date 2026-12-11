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
  getWorkFilterCategories,
  hasValidationErrors,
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
  assert.equal(categories.length, 7);

  assert.equal(filterWorksByCategory(works, 'all').length, 6);
  const filteredTap = filterWorksByCategory(works, 'leaking-tap-mixer');
  assert.equal(filteredTap.length, 1);
  assert.equal(filteredTap[0].id, 'work-kitchen-mixer');
});

test('getEnabledServices, getFeaturedServicesRow, and getConfirmedLocalities reflect owner configuration', () => {
  assert.equal(getEnabledServices(siteConfig).length, 8);
  const featuredRow = getFeaturedServicesRow(siteConfig);
  assert.equal(featuredRow.length, 8);
  assert.equal(featuredRow[featuredRow.length - 1].id, 'other-plumbing-work');
  assert.equal(
    featuredRow.every((service) => Boolean(service.imageSrc && service.imageSrc.trim().length > 0)),
    true
  );
  assert.deepEqual(getConfirmedLocalities(siteConfig), []);

  const customConfig = cloneConfig();
  customConfig.services[0].enabled = false;
  customConfig.localities.confirmed = ['Civil Lines', ' ', 'Rajendra Nagar'];

  assert.equal(getEnabledServices(customConfig).length, 7);
  assert.equal(getFeaturedServicesRow(customConfig).length, 7);
  assert.deepEqual(getConfirmedLocalities(customConfig), [
    'Civil Lines',
    'Rajendra Nagar',
  ]);
});

test('buildPlumberJsonLd outputs Plumber schema and omits unconfirmed optional fields', () => {
  const baseLd = buildPlumberJsonLd(siteConfig);
  assert.equal(baseLd['@type'], 'Plumber');
  assert.equal(baseLd.name, 'Rishipal Kashyap');
  assert.equal(baseLd.telephone, '+918171763253');
  assert.equal(baseLd.email, 'rishipal.plumber@gmail.com');
  assert.equal('address' in baseLd, false);
  assert.equal('openingHours' in baseLd, false);
  assert.ok(Array.isArray(baseLd.sameAs));

  const populatedConfig = cloneConfig();
  populatedConfig.localities.confirmed = ['Civil Lines', 'DD Puram'];
  populatedConfig.business.streetAddress = 'Shop 4, Station Road';
  populatedConfig.business.postalCode = '243001';
  populatedConfig.business.openingHours = ['Mo-Su 08:00-20:00'];

  const richLd = buildPlumberJsonLd(populatedConfig);
  assert.ok(Array.isArray(richLd.areaServed));
  assert.ok(richLd.address);
  assert.ok(richLd.openingHours);
});

test('getNextSlideIndex wraps cleanly forwards and backwards', () => {
  assert.equal(getNextSlideIndex(0, 1, 4), 1);
  assert.equal(getNextSlideIndex(3, 1, 4), 0);
  assert.equal(getNextSlideIndex(0, -1, 4), 3);
  assert.equal(getNextSlideIndex(2, -1, 4), 1);
  assert.equal(getNextSlideIndex(0, 1, 0), 0);
});
