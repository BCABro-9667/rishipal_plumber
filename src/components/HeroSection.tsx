import React, { useState } from 'react';
import { Mail, Phone, Wrench } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackCallClick } from '../utils/analytics';
import { WhatsAppIcon } from './SocialIcons';

export const HeroSection: React.FC = () => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="top"
      className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#E6E2D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text & CTAs come first in DOM so mobile shows headline, number, and call button before the image */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#334766] mb-3">
              {siteConfig.business.serviceAreaLabel}
            </p>

            <h1 className="font-display text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-tight leading-[1.15] text-[#0F1F3D] text-balance">
              Plumber in Bareilly for leaks, repairs and installations.
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#334766] max-w-xl">
              Tell Rishipal what needs fixing and where you’re located. Call directly or share the details on WhatsApp.
            </p>

            <div className="mt-5">
              <a
                href={siteConfig.business.phoneHref}
                onClick={() => trackCallClick('hero_number')}
                className="inline-flex items-center gap-2 text-lg font-semibold text-[#0F1F3D] hover:text-[#1D54A6] transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D54A6] rounded-sm"
              >
                <Phone className="w-4 h-4 text-[#1D54A6]" aria-hidden="true" />
                <span>{siteConfig.business.mobileDisplay}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={siteConfig.business.phoneHref}
                onClick={() => trackCallClick('hero_primary')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[50px] bg-[#1D54A6] text-white text-base font-semibold whitespace-nowrap shrink-0 hover:bg-[#174488] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Rishipal</span>
              </a>

              {siteConfig.whatsapp.enabled ? (
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[50px] border border-[#0F1F3D]/25 bg-white text-[#0F1F3D] text-base font-semibold whitespace-nowrap shrink-0 hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Your Problem</span>
                </a>
              ) : (
                <a
                  href={siteConfig.business.emailHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[50px] border border-[#0F1F3D]/25 bg-white text-[#0F1F3D] text-base font-semibold whitespace-nowrap shrink-0 hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Email Rishipal</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="bg-transparent border-0">
              {!imageFailed ? (
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/assets/optimized/hero-plumber-640w.webp 640w, /assets/optimized/hero-plumber-960w.webp 960w, /assets/optimized/hero-plumber-1280w.webp 1280w"
                    sizes="(min-width: 1024px) 540px, (min-width: 640px) 600px, 92vw"
                  />
                  <img
                    src="/assets/optimized/hero-plumber-960w.png"
                    alt={siteConfig.media.heroIllustrativeImage.alt}
                    width={960}
                    height={720}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    fetchPriority="high"
                    decoding="sync"
                    onError={() => setImageFailed(true)}
                    className="w-full h-auto aspect-[4/3] object-contain block bg-transparent"
                  />
                </picture>
              ) : (
                <div className="w-full aspect-[4/3] flex flex-col items-center justify-center p-8 text-center text-[#334766]">
                  <Wrench className="w-10 h-10 text-[#1D54A6] mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#0F1F3D]">
                    {siteConfig.business.displayName} — {siteConfig.business.roleSubtitle}
                  </p>
                </div>
              )}
              <figcaption className="sr-only">
                {siteConfig.media.heroIllustrativeImage.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
