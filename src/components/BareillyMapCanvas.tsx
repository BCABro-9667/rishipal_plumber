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
import { MapPin } from 'lucide-react';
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

const BareillyMapInner: React.FC<{ apiKey: string }> = ({ apiKey }) => {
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

export const BareillyMapCanvas: React.FC<{ apiKey: string }> = ({ apiKey }) => (
  <APIProvider
    apiKey={apiKey}
    libraries={['places', 'marker']}
    language="en"
    region="IN"
  >
    <BareillyMapInner apiKey={apiKey} />
  </APIProvider>
);

export default BareillyMapCanvas;
