import React, { useState } from 'react';
import { Phone, User } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackCallClick } from '../utils/analytics';

export const AboutSection: React.FC = () => {
  const { ownerPortraitUrl, ownerPortraitAlt } = siteConfig.media;
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-20 py-14 sm:py-16 border-b border-[#E6E2D8] bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-2xl border border-[#E3DFD7] bg-[#F2F5FA]">
              {ownerPortraitUrl && !portraitFailed ? (
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/assets/optimized/owner-portrait-480w.webp 480w, /assets/optimized/owner-portrait-800w.webp 800w"
                    sizes="(min-width: 1024px) 440px, 90vw"
                  />
                  <img
                    src={ownerPortraitUrl}
                    alt={ownerPortraitAlt}
                    width={480}
                    height={499}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-auto pt-4 object-contain object-bottom block mx-auto"
                  />
                </picture>
              ) : (
                <div className="w-full aspect-[4/3] flex flex-col items-center justify-center p-8 text-center bg-[#F2F0EB] text-[#334766]">
                  <User className="w-10 h-10 text-[#1D54A6] mb-2" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#0F1F3D]">
                    {siteConfig.business.displayName}
                  </p>
                </div>
              )}
              <figcaption className="px-4 py-2.5 text-xs text-[#4A5D7A] bg-white border-t border-[#E6E2D8]">
                {siteConfig.business.displayName} · {siteConfig.business.roleSubtitle}
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
              Speak directly with Rishipal Kashyap
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334766]">
              When a tap keeps dripping, a pipe joint starts leaking, or a bathroom fitting stops working, you can call or message Rishipal Kashyap directly. There is no middleman or call centre—you explain the issue straight to the plumber who handles repairs and installations in Bareilly.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#334766]">
              Share what needs fixing along with your locality in Bareilly so Rishipal can check availability, understand any fittings or washers that may be needed, and agree on a visit time with you.
            </p>
            <p
              lang="hi"
              className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#334766] font-devanagari"
            >
              बरेली में बोरवेल व हैंडपंप फिटिंग, सबमर्सिबल मोटर कनेक्शन, नल की मरम्मत, पाइप लीकेज या बाथरूम फिटिंग के लिए आप हिंदी या इंग्लिश में कॉल या WhatsApp पर अपनी समस्या बता सकते हैं।
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.business.phoneHref}
                onClick={() => trackCallClick('about')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold hover:bg-[#174488] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {siteConfig.business.mobileDisplay}</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[50px] border border-[#0F1F3D]/25 bg-white text-[#0F1F3D] text-sm font-semibold hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                Arrange a visit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
