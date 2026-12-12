import React, { useState } from 'react';
import { Phone, Wrench } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackCallClick } from '../utils/analytics';
import { WhatsAppIcon } from './SocialIcons';

const BANNER_FALLBACK = '/assets/aistudio/Indian_plumber_fitting_a_mixer_tap_59afb051.png';
const BANNER_ALT =
  'Plumber fitting a chrome wall mixer tap in a Bareilly bathroom with wrench and toolbox';

export const ServiceCtaBanner: React.FC = () => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      aria-label="Book a plumber in Bareilly"
      className="py-10 sm:py-12 border-b border-[#E6E2D8] bg-[#FAF9F6]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-[#E3DFD7] bg-[#FBECDE] md:min-h-[340px] lg:min-h-[410px] flex flex-col justify-center">
          {/* Desktop / tablet full banner artwork aligned right so left wall space holds SEO copy & CTAs */}
          {!imageFailed && (
            <>
              <picture className="hidden md:block">
                <source
                  media="(max-width: 767px)"
                  srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
                />
                <source
                  media="(min-width: 768px)"
                  type="image/webp"
                  srcSet="/assets/optimized/cta-banner-960w.webp 960w, /assets/optimized/cta-banner-1440w.webp 1440w"
                  sizes="(min-width: 1200px) 1152px, 95vw"
                />
                <img
                  src="/assets/optimized/cta-banner-960w.webp"
                  alt={BANNER_ALT}
                  width={1440}
                  height={576}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                  className="hidden md:block absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
                />
              </picture>
              <div
                aria-hidden="true"
                className="hidden md:block absolute inset-y-0 left-0 md:w-[56%] lg:w-[50%] bg-gradient-to-r from-[#FBECDE] via-[#FBECDE]/95 to-transparent pointer-events-none"
              />
            </>
          )}

          {/* Left-side SEO copy and conversion CTAs */}
          <div className="relative z-10 w-full md:max-w-[50%] lg:max-w-[45%] px-6 pt-6 pb-4 sm:p-8 lg:p-10">
            <p className="text-xs sm:text-sm font-semibold text-[#1D54A6] mb-2">
              Direct Plumber Visit · {siteConfig.business.serviceAreaLabel}
            </p>

            <h2 className="font-display text-2xl sm:text-[1.7rem] lg:text-[2rem] font-bold tracking-tight leading-[1.18] text-[#0F1F3D] text-balance">
              Reliable Plumber in Bareilly for Tap, Pipe &amp; Bathroom Fittings
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#2C3E5D]">
              Need plumbing installation or repair at home? Speak directly with Rishipal Kashyap for borewell &amp; hand pump fitting, wall mixers, pipe leakage repair, and cistern work across Bareilly.
            </p>

            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={siteConfig.business.phoneHref}
                onClick={() => trackCallClick('cta_banner')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[50px] bg-[#1D54A6] text-white text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 hover:bg-[#174488] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {siteConfig.business.mobileDisplay}</span>
              </a>

              {siteConfig.whatsapp.enabled && (
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[50px] border border-[#0F1F3D]/20 bg-white text-[#0F1F3D] text-sm sm:text-base font-semibold whitespace-nowrap shrink-0 hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Book on WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Mobile stacked banner blended seamlessly into top text area with no hard seam */}
          {!imageFailed ? (
            <div className="md:hidden relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-6 z-10 bg-gradient-to-b from-[#FBECDE] via-[#FBECDE]/45 to-transparent"
              />
              <picture>
                <source
                  media="(min-width: 768px)"
                  srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
                />
                <source
                  media="(max-width: 767px)"
                  type="image/webp"
                  srcSet="/assets/optimized/cta-banner-640w.webp 640w, /assets/optimized/cta-banner-960w.webp 960w"
                  sizes="92vw"
                />
                <img
                  src={BANNER_FALLBACK}
                  alt={BANNER_ALT}
                  width={640}
                  height={256}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImageFailed(true)}
                  className="w-full h-[220px] sm:h-[260px] block object-cover object-[76%_top]"
                />
              </picture>
            </div>
          ) : (
            <div className="md:hidden p-6 flex items-center gap-3 text-[#334766]">
              <Wrench className="w-6 h-6 text-[#1D54A6] shrink-0" aria-hidden="true" />
              <span className="text-sm font-medium">{BANNER_ALT}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
