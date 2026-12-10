import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ResolvedBareillyPlace {
  location: google.maps.LatLngLiteral;
  viewport: google.maps.LatLngBoundsLiteral | null;
  displayName: string;
  formattedAddress: string;
}

const BareillyViewportFitter: React.FC<{
  viewport: google.maps.LatLngBoundsLiteral | null;
}> = ({ viewport }) => {
  const map = useMap();
  const fittedRef = useRef(false);

  useEffect(() => {
    if (!map || !viewport || fittedRef.current) return;
    fittedRef.current = true;
    map.fitBounds(viewport, 32);
  }, [map, viewport]);

  return null;
};

const BareillyMapCanvas: React.FC<{ apiKey: string }> = ({ apiKey }) => {
  const status = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [resolvedPlace, setResolvedPlace] =
    useState<ResolvedBareillyPlace | null>(null);
  const [fallbackToEmbed, setFallbackToEmbed] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const fetchedForQueryRef = useRef<string | null>(null);

  const areaQuery = siteConfig.business.serviceAreaLabel;

  useEffect(() => {
    if (
      status === APILoadingStatus.FAILED ||
      status === APILoadingStatus.AUTH_FAILURE
    ) {
      setFallbackToEmbed(true);
    }
  }, [status]);

  useEffect(() => {
    if (!placesLib || fetchedForQueryRef.current === areaQuery) return;
    fetchedForQueryRef.current = areaQuery;

    let cancelled = false;

    placesLib.Place.searchByText({
      textQuery: areaQuery,
      fields: ['location', 'viewport', 'displayName', 'formattedAddress'],
      region: 'in',
      language: 'en',
    })
      .then((response) => {
        if (cancelled) return;
        const first = response.places?.[0];
        if (first?.location) {
          const vp = first.viewport?.toJSON() ?? null;
          setResolvedPlace({
            location: {
              lat: first.location.lat(),
              lng: first.location.lng(),
            },
            viewport: vp,
            displayName: first.displayName ?? siteConfig.business.city,
            formattedAddress: first.formattedAddress ?? areaQuery,
          });
        } else {
          setFallbackToEmbed(true);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('QuotaExceededError') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setFallbackToEmbed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, areaQuery]);

  if (fallbackToEmbed) {
    const embedParams = new URLSearchParams({
      key: apiKey,
      q: areaQuery,
      zoom: '12',
      language: 'en',
      region: 'IN',
      solution_id: 'gmp_mcp_codeassist_v1_aistudio',
    });

    return (
      <iframe
        title={`Google Map of ${areaQuery}`}
        src={`https://www.google.com/maps/embed/v1/place?${embedParams.toString()}`}
        className="w-full h-full border-0 block"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if (!resolvedPlace) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#EEF2F7] text-[#334766] px-4 text-center">
        <MapPin className="w-6 h-6 text-[#1D54A6]" aria-hidden="true" />
        <p className="text-sm font-medium">Loading Bareilly service area map…</p>
      </div>
    );
  }

  return (
    <GoogleMap
      defaultCenter={resolvedPlace.location}
      defaultZoom={12}
      mapId="DEMO_MAP_ID"
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <BareillyViewportFitter viewport={resolvedPlace.viewport} />
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.location}
        onClick={() => setInfoOpen((open) => !open)}
        title={`${siteConfig.business.displayName} — ${resolvedPlace.displayName}`}
      >
        <Pin
          background="#1D54A6"
          borderColor="#0F1F3D"
          glyphColor="#FFFFFF"
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
          <div className="text-sm text-[#0F1F3D] pr-1 max-w-[220px]">
            <p className="font-semibold">{siteConfig.business.displayName}</p>
            <p className="text-xs text-[#334766] mt-0.5">
              {siteConfig.business.roleSubtitle} · {resolvedPlace.formattedAddress}
            </p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const ServiceMapSection: React.FC = () => {
  const apiKey =
    (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ??
    '';
  const mapsProfileUrl =
    siteConfig.socialProfiles.googleBusinessProfile.trim() ||
    'https://www.google.com/maps/place/Bareilly,+Uttar+Pradesh/';

  return (
    <section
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
          <APIProvider
            apiKey={apiKey}
            libraries={['places', 'marker']}
            language="en"
            region="IN"
          >
            <BareillyMapCanvas apiKey={apiKey} />
          </APIProvider>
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
