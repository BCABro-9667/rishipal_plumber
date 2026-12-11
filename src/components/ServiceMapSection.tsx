import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const LazyBareillyMapCanvas = lazy(() => import('./BareillyMapCanvas'));

export const ServiceMapSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldMountMap, setShouldMountMap] = useState(false);

  const apiKey =
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ??
    '';
  const mapsProfileUrl =
    siteConfig.socialProfiles.googleBusinessProfile.trim() ||
    'https://www.google.com/maps/place/Bareilly,+Uttar+Pradesh/';

  useEffect(() => {
    if (!apiKey || shouldMountMap) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldMountMap(true);
      return;
    }
    const target = sectionRef.current;
    if (!target) {
      setShouldMountMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(target);

    return () => observer.disconnect();
  }, [apiKey, shouldMountMap]);

  const mapPlaceholder = (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#EEF2F7] text-[#334766] px-4 text-center">
      <MapPin className="w-6 h-6 text-[#1D54A6]" aria-hidden="true" />
      <p className="text-sm font-medium">
        {siteConfig.business.serviceAreaLabel} — interactive map loads on scroll
      </p>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="service-map"
      aria-label="Bareilly service coverage map"
      className="scroll-mt-20 pt-14 sm:pt-16 pb-0 bg-[#FAF9F6] border-t border-[#E6E2D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
            Service area map — Bareilly
          </h2>
          <p className="mt-2 text-base text-[#334766] leading-relaxed">
            Local plumbing repairs and bathroom fitting visits across{' '}
            {siteConfig.business.serviceAreaLabel}.
          </p>
        </div>

        <a
          href={mapsProfileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-[50px] border border-[#0F1F3D]/25 bg-white text-sm font-semibold text-[#0F1F3D] hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Full-width horizontal map */}
      <div className="w-full h-[380px] sm:h-[440px] lg:h-[480px] border-t border-[#E3DFD7] bg-[#EEF2F7]">
        {apiKey ? (
          shouldMountMap ? (
            <Suspense fallback={mapPlaceholder}>
              <LazyBareillyMapCanvas apiKey={apiKey} />
            </Suspense>
          ) : (
            mapPlaceholder
          )
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-4 text-center">
            <MapPin className="w-7 h-7 text-[#1D54A6]" aria-hidden="true" />
            <p className="text-base font-semibold text-[#0F1F3D]">
              {siteConfig.business.serviceAreaLabel}
            </p>
            <a
              href={mapsProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold hover:bg-[#174488] transition-colors"
            >
              <span>View Bareilly on Google Maps</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
