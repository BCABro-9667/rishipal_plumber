import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackCallClick } from '../utils/analytics';

interface ServiceAreaSectionProps {
  confirmedLocalities: string[];
}

export const ServiceAreaSection: React.FC<ServiceAreaSectionProps> = ({
  confirmedLocalities,
}) => {
  return (
    <section
      id="service-area"
      className="scroll-mt-20 py-14 sm:py-16 border-b border-[#E6E2D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
            Plumbing services in Bareilly
          </h2>
          <p className="mt-2.5 text-base text-[#334766] leading-relaxed">
            Serving homes and local properties in {siteConfig.business.serviceAreaLabel}.
          </p>
        </div>

        {confirmedLocalities.length > 0 ? (
          <div className="mt-6">
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {confirmedLocalities.map((locality) => (
                <li
                  key={locality}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl border border-[#E3DFD7] bg-white text-sm font-medium text-[#0F1F3D]"
                >
                  <MapPin className="w-4 h-4 text-[#1D54A6] shrink-0" aria-hidden="true" />
                  <span>{locality}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-[#334766]">
              Located in another part of Bareilly?{' '}
              <a
                href="#contact"
                className="font-semibold text-[#1D54A6] hover:underline underline-offset-4"
              >
                Share your locality
              </a>{' '}
              to check visit availability.
            </p>
          </div>
        ) : (
          <div className="mt-6 p-6 rounded-xl border border-[#E3DFD7] bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-[#1D54A6] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-base font-semibold text-[#0F1F3D]">
                  {siteConfig.localities.pendingMessage}
                </p>
                <p className="mt-1 text-sm text-[#334766]">
                  Mention your colony, mohalla, or nearest main road when you call or send a WhatsApp enquiry.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-[50px] border border-[#0F1F3D]/25 bg-white text-sm font-semibold text-[#0F1F3D] hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors whitespace-nowrap"
              >
                Check availability
              </a>
              <a
                href={siteConfig.business.phoneHref}
                onClick={() => trackCallClick('service_area')}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold hover:bg-[#174488] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call now</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
