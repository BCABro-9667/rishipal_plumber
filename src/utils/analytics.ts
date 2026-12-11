export type CallPlacement =
  | 'header'
  | 'header_mobile'
  | 'hero_number'
  | 'hero_primary'
  | 'cta_banner'
  | 'about'
  | 'service_area'
  | 'contact_card'
  | 'footer'
  | 'mobile_sticky';

export type WhatsAppPlacement =
  | 'contact_card'
  | 'contact_draft_followup'
  | 'footer'
  | 'mobile_sticky'
  | 'social_icons';

export type LeadMethod = 'whatsapp' | 'email';

export interface AnalyticsEventPayload {
  event: 'click_call' | 'click_whatsapp' | 'generate_lead';
  event_category: 'engagement' | 'conversion';
  placement?: string;
  method?: LeadMethod;
  service_id?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    __gaInitializedId?: string;
  }
}

const VALID_GA4_ID_RE = /^(G|AW|GT)-[A-Z0-9]+$/i;

export function getConfiguredMeasurementId(rawId?: string): string | null {
  const candidate = (
    rawId ??
    (typeof import.meta !== 'undefined' &&
    typeof import.meta.env !== 'undefined'
      ? (import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined)
      : undefined) ??
    ''
  ).trim();

  if (!candidate || !VALID_GA4_ID_RE.test(candidate)) {
    return null;
  }
  return candidate;
}

export function initAnalytics(measurementIdOverride?: string): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  window.dataLayer = window.dataLayer || [];

  const measurementId = getConfiguredMeasurementId(measurementIdOverride);
  if (!measurementId) {
    return false;
  }

  if (window.__gaInitializedId === measurementId) {
    return true;
  }

  window.__gaInitializedId = measurementId;

  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
  }

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    allow_google_signals: false,
  });

  const existingScript = document.querySelector<HTMLScriptElement>(
    `script[src^="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}"]`
  );
  if (!existingScript) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  return true;
}

export function emitAnalyticsEvent(
  payload: AnalyticsEventPayload,
  targetWindow: Pick<Window, 'dataLayer' | 'gtag'> | undefined =
    typeof window !== 'undefined' ? window : undefined
): AnalyticsEventPayload | null {
  if (!targetWindow) {
    return null;
  }

  const { event, ...params } = payload;
  const cleanParams: Record<string, string> = {};

  for (const [key, val] of Object.entries(params)) {
    if (typeof val === 'string' && val.trim().length > 0) {
      cleanParams[key] = val.trim();
    }
  }

  targetWindow.dataLayer = targetWindow.dataLayer || [];
  targetWindow.dataLayer.push({
    event,
    ...cleanParams,
  });

  if (typeof targetWindow.gtag === 'function') {
    targetWindow.gtag('event', event, cleanParams);
  }

  return {
    event,
    event_category: payload.event_category,
    ...cleanParams,
  } as AnalyticsEventPayload;
}

export function trackCallClick(
  placement: CallPlacement,
  targetWindow?: Pick<Window, 'dataLayer' | 'gtag'>
): AnalyticsEventPayload | null {
  return emitAnalyticsEvent(
    {
      event: 'click_call',
      event_category: 'engagement',
      placement,
    },
    targetWindow
  );
}

export function trackWhatsAppClick(
  placement: WhatsAppPlacement,
  targetWindow?: Pick<Window, 'dataLayer' | 'gtag'>
): AnalyticsEventPayload | null {
  return emitAnalyticsEvent(
    {
      event: 'click_whatsapp',
      event_category: 'engagement',
      placement,
    },
    targetWindow
  );
}

export function createLeadSignature(input: {
  serviceId: string;
  name: string;
  locality: string;
  description: string;
}): string {
  return [
    input.serviceId.trim().toLowerCase(),
    input.name.trim().toLowerCase(),
    input.locality.trim().toLowerCase(),
    input.description.trim().toLowerCase(),
  ].join('|');
}

export class LeadConversionTracker {
  private lastTrackedSignature: string | null = null;

  trackOnce(
    signature: string,
    options: { method: LeadMethod; serviceId: string },
    targetWindow?: Pick<Window, 'dataLayer' | 'gtag'>
  ): boolean {
    if (!signature || this.lastTrackedSignature === signature) {
      return false;
    }

    this.lastTrackedSignature = signature;
    emitAnalyticsEvent(
      {
        event: 'generate_lead',
        event_category: 'conversion',
        method: options.method,
        service_id: options.serviceId,
      },
      targetWindow
    );
    return true;
  }

  reset(): void {
    this.lastTrackedSignature = null;
  }
}
