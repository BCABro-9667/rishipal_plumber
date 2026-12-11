import React, { useEffect, useMemo, useState } from 'react';
import { siteConfig } from './config/siteConfig';
import {
  buildPlumberJsonLd,
  getActiveSocialLinks,
  getConfirmedLocalities,
  getEnabledServices,
  getFeaturedServicesRow,
} from './utils/plumbingSite';
import { initAnalytics } from './utils/analytics';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ServiceCtaBanner } from './components/ServiceCtaBanner';
import { MyWorksSection } from './components/MyWorksSection';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { ServiceMapSection } from './components/ServiceMapSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  const enabledServices = useMemo(() => getEnabledServices(siteConfig), []);
  const featuredServicesRow = useMemo(
    () => getFeaturedServicesRow(siteConfig),
    []
  );
  const confirmedLocalities = useMemo(() => getConfirmedLocalities(siteConfig), []);
  const activeSocialLinks = useMemo(() => getActiveSocialLinks(siteConfig), []);

  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    enabledServices[0]?.id ?? ''
  );
  const [selectionNonce, setSelectionNonce] = useState<number>(0);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    initAnalytics();

    document.title = siteConfig.seo.title;

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const configuredUrl =
      siteConfig.productionDomain.replace(/\/+$/, '') + '/';
    if (canonical) {
      canonical.href = configuredUrl;
    }

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.content = configuredUrl;
    }

    const robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (robotsMeta && window.location.hostname.endsWith('.run.app')) {
      robotsMeta.content = 'noindex, nofollow';
    }

    const jsonLdScript = document.getElementById('plumber-jsonld');
    if (jsonLdScript) {
      jsonLdScript.textContent = JSON.stringify(buildPlumberJsonLd(siteConfig));
    }
  }, []);

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setSelectionNonce((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0F1F3D]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[50px] focus:bg-[#0F1F3D] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <ServicesSection
          services={featuredServicesRow}
          onSelectService={handleSelectService}
        />
        <ServiceCtaBanner />
        <MyWorksSection
          works={siteConfig.media.completedWorkGallery}
          onEnquireWork={handleSelectService}
        />
        <AboutSection />
        <ReviewsSection reviews={siteConfig.reviews} />
        <ServiceAreaSection confirmedLocalities={confirmedLocalities} />
        <FaqSection faqs={siteConfig.faqs} />
        <ContactSection
          services={enabledServices}
          selectedServiceId={selectedServiceId}
          onChangeServiceId={setSelectedServiceId}
          socialLinks={activeSocialLinks}
          selectionNonce={selectionNonce}
        />
        <ServiceMapSection />
      </main>

      <Footer socialLinks={activeSocialLinks} />
      <MobileStickyBar />
    </div>
  );
}
