import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createLeadSignature,
  getConfiguredMeasurementId,
  LeadConversionTracker,
  trackCallClick,
  trackWhatsAppClick,
  type AnalyticsEventPayload,
} from './analytics';

function createMockWindow() {
  const dataLayer: Array<Record<string, unknown>> = [];
  const gtagCalls: Array<unknown[]> = [];
  return {
    dataLayer,
    gtag: (...args: unknown[]) => {
      gtagCalls.push(args);
    },
    gtagCalls,
  };
}

test('getConfiguredMeasurementId validates real GA4/GTM IDs and rejects placeholders', () => {
  assert.equal(getConfiguredMeasurementId(''), null);
  assert.equal(getConfiguredMeasurementId('YOUR_GA_ID'), null);
  assert.equal(getConfiguredMeasurementId('G-12345ABC'), 'G-12345ABC');
  assert.equal(getConfiguredMeasurementId('GT-XYZ999'), 'GT-XYZ999');
});

test('trackCallClick and trackWhatsAppClick push zero-PII engagement events', () => {
  const mockWin = createMockWindow();

  const callEvent = trackCallClick('hero_primary', mockWin) as AnalyticsEventPayload;
  const waEvent = trackWhatsAppClick('mobile_sticky', mockWin) as AnalyticsEventPayload;

  assert.equal(callEvent.event, 'click_call');
  assert.equal(callEvent.placement, 'hero_primary');
  assert.equal(waEvent.event, 'click_whatsapp');
  assert.equal(waEvent.placement, 'mobile_sticky');

  assert.equal(mockWin.dataLayer.length, 2);
  assert.deepEqual(mockWin.dataLayer[0], {
    event: 'click_call',
    event_category: 'engagement',
    placement: 'hero_primary',
  });
  assert.equal(mockWin.gtagCalls.length, 2);

  // Confirm no phone numbers or PII leak into payloads
  const serialized = JSON.stringify(mockWin.dataLayer);
  assert.equal(serialized.includes('8171763253'), false);
});

test('LeadConversionTracker deduplicates repeated clicks on the same submission and strips PII', () => {
  const mockWin = createMockWindow();
  const tracker = new LeadConversionTracker();

  const sig1 = createLeadSignature({
    serviceId: 'leaking-tap-mixer',
    name: 'Anurag Saxena',
    locality: 'Rajendra Nagar',
    description: 'Kitchen mixer tap dripping from handle',
  });

  const firstFired = tracker.trackOnce(
    sig1,
    { method: 'whatsapp', serviceId: 'leaking-tap-mixer' },
    mockWin
  );
  const duplicateFired = tracker.trackOnce(
    sig1,
    { method: 'whatsapp', serviceId: 'leaking-tap-mixer' },
    mockWin
  );

  assert.equal(firstFired, true);
  assert.equal(duplicateFired, false);
  assert.equal(mockWin.dataLayer.length, 1);

  const eventPayload = JSON.stringify(mockWin.dataLayer[0]);
  assert.equal(eventPayload.includes('Anurag'), false);
  assert.equal(eventPayload.includes('Rajendra Nagar'), false);
  assert.equal(eventPayload.includes('Kitchen mixer tap'), false);
  assert.deepEqual(mockWin.dataLayer[0], {
    event: 'generate_lead',
    event_category: 'conversion',
    method: 'whatsapp',
    service_id: 'leaking-tap-mixer',
  });

  // Submitting a genuinely edited new enquiry should track once again
  const sig2 = createLeadSignature({
    serviceId: 'pipe-leakage',
    name: 'Anurag Saxena',
    locality: 'Civil Lines',
    description: 'Pipe joint leaking in bathroom wall',
  });
  assert.equal(
    tracker.trackOnce(sig2, { method: 'whatsapp', serviceId: 'pipe-leakage' }, mockWin),
    true
  );
  assert.equal(mockWin.dataLayer.length, 2);
});
