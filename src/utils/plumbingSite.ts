import type {
  PlumbingServiceItem,
  SiteConfig,
  WorkGalleryItem,
} from '../config/siteConfig';

export interface EnquiryFormInput {
  name: string;
  locality: string;
  serviceId: string;
  description: string;
}

export interface EnquiryFormErrors {
  name?: string;
  locality?: string;
  serviceId?: string;
  description?: string;
}

export type SocialPlatformKey =
  | 'whatsapp'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'x'
  | 'googleBusinessProfile';

export interface ActiveSocialLink {
  key: SocialPlatformKey;
  label: string;
  href: string;
}

export interface WorkFilterOption {
  id: string;
  label: string;
}

export function isValidExternalUrl(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed === '#' || trimmed.startsWith('#')) return false;
  try {
    const parsed = new URL(trimmed);
    return (
      (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      Boolean(parsed.hostname) &&
      parsed.hostname.includes('.')
    );
  } catch {
    return false;
  }
}

export function getEnabledServices(config: SiteConfig): PlumbingServiceItem[] {
  return config.services.filter((service) => service.enabled);
}

export function getFeaturedServicesRow(config: SiteConfig): PlumbingServiceItem[] {
  return config.services.filter((service) => service.enabled && service.featuredInRow);
}

export function getConfirmedLocalities(config: SiteConfig): string[] {
  return config.localities.confirmed
    .map((locality) => locality.trim())
    .filter((locality) => locality.length > 0);
}

export function getWorkFilterCategories(
  works: WorkGalleryItem[]
): WorkFilterOption[] {
  const seen = new Set<string>();
  const categories: WorkFilterOption[] = [{ id: 'all', label: 'All Works' }];

  for (const item of works) {
    if (!seen.has(item.serviceId)) {
      seen.add(item.serviceId);
      categories.push({ id: item.serviceId, label: item.categoryLabel });
    }
  }

  return categories;
}

export function filterWorksByCategory(
  works: WorkGalleryItem[],
  categoryId: string
): WorkGalleryItem[] {
  if (!categoryId || categoryId === 'all') {
    return works;
  }
  return works.filter((item) => item.serviceId === categoryId);
}

export function getNextSlideIndex(
  currentIndex: number,
  delta: number,
  totalSlides: number
): number {
  if (totalSlides <= 0) return 0;
  return (((currentIndex + delta) % totalSlides) + totalSlides) % totalSlides;
}

export function validateEnquiryForm(input: EnquiryFormInput): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (input.locality.trim().length < 2) {
    errors.locality = 'Please enter your locality or area in Bareilly.';
  }

  if (!input.serviceId.trim()) {
    errors.serviceId = 'Please choose the plumbing service you need.';
  }

  if (input.description.trim().length < 5) {
    errors.description = 'Please briefly describe the plumbing issue.';
  }

  return errors;
}

export function hasValidationErrors(errors: EnquiryFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatWhatsAppMessage(
  template: string,
  data: {
    serviceTitle: string;
    locality: string;
    description: string;
    name: string;
  }
): string {
  const service = data.serviceTitle.trim();
  const locality = data.locality.trim();
  const description = data.description.trim();
  const name = data.name.trim();

  return template
    .replace(/\[service\]/g, service)
    .replace(/\[locality\]/g, locality)
    .replace(/\[description\]/g, description)
    .replace(/\[name\]/g, name);
}

export function buildWhatsAppUrl(
  config: SiteConfig,
  data: {
    serviceTitle: string;
    locality: string;
    description: string;
    name: string;
  }
): string | null {
  if (!config.whatsapp.enabled) {
    return null;
  }

  const digits = config.whatsapp.number.replace(/\D/g, '');
  if (!digits) {
    return null;
  }

  const message = formatWhatsAppMessage(config.whatsapp.messageTemplate, data);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoEnquiryUrl(
  config: SiteConfig,
  data: {
    serviceTitle: string;
    locality: string;
    description: string;
    name: string;
  }
): string {
  const subject = `Plumbing enquiry in ${data.locality.trim()}, Bareilly — ${data.serviceTitle.trim()}`;
  const body = formatWhatsAppMessage(config.whatsapp.messageTemplate, data);
  return `mailto:${config.business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getActiveSocialLinks(config: SiteConfig): ActiveSocialLink[] {
  const links: ActiveSocialLink[] = [];

  if (config.whatsapp.enabled) {
    const whatsappHref = config.whatsapp.directLink.trim()
      ? config.whatsapp.directLink.trim()
      : `https://wa.me/${config.whatsapp.number.replace(/\D/g, '')}`;
    if (isValidExternalUrl(whatsappHref)) {
      links.push({
        key: 'whatsapp',
        label: 'WhatsApp Rishipal Kashyap',
        href: whatsappHref,
      });
    }
  }

  const optionalProfiles: Array<{
    key: Exclude<SocialPlatformKey, 'whatsapp'>;
    label: string;
    url: string;
  }> = [
    {
      key: 'googleBusinessProfile',
      label: 'Google Business Profile / Maps',
      url: config.socialProfiles.googleBusinessProfile,
    },
    {
      key: 'instagram',
      label: 'Instagram',
      url: config.socialProfiles.instagram,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      url: config.socialProfiles.facebook,
    },
    {
      key: 'youtube',
      label: 'YouTube',
      url: config.socialProfiles.youtube,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      url: config.socialProfiles.linkedin,
    },
    {
      key: 'x',
      label: 'X (Twitter)',
      url: config.socialProfiles.x,
    },
  ];

  for (const profile of optionalProfiles) {
    if (isValidExternalUrl(profile.url)) {
      links.push({
        key: profile.key,
        label: profile.label,
        href: profile.url.trim(),
      });
    }
  }

  return links;
}

export function buildPlumberJsonLd(config: SiteConfig): Record<string, unknown> {
  const confirmedLocalities = getConfirmedLocalities(config);
  const sameAs = getActiveSocialLinks(config)
    .filter((item) => item.key !== 'whatsapp')
    .map((item) => item.href);

  const areaServed: Array<Record<string, unknown>> = [
    {
      '@type': 'City',
      name: config.business.city,
      containedInPlace: {
        '@type': 'State',
        name: config.business.state,
      },
    },
    ...confirmedLocalities.map((locality) => ({
      '@type': 'Place',
      name: `${locality}, ${config.business.city}`,
    })),
  ];

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    name: config.business.displayName,
    description: config.business.description,
    telephone: config.business.telephoneE164,
    email: config.business.email,
    areaServed: areaServed.length === 1 ? areaServed[0] : areaServed,
  };

  if (isValidExternalUrl(config.productionDomain)) {
    jsonLd.url = config.productionDomain.replace(/\/+$/, '') + '/';
  }

  if (sameAs.length > 0) {
    jsonLd.sameAs = sameAs;
  }

  if (config.business.streetAddress.trim() || config.business.postalCode.trim()) {
    jsonLd.address = {
      '@type': 'PostalAddress',
      ...(config.business.streetAddress.trim()
        ? { streetAddress: config.business.streetAddress.trim() }
        : {}),
      addressLocality: config.business.city,
      addressRegion: config.business.state,
      ...(config.business.postalCode.trim()
        ? { postalCode: config.business.postalCode.trim() }
        : {}),
      addressCountry: 'IN',
    };
  }

  if (config.business.openingHours.length > 0) {
    jsonLd.openingHours = config.business.openingHours;
  }

  return jsonLd;
}
