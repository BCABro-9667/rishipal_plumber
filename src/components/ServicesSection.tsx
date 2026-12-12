import React from 'react';
import {
  ArrowRight,
  Droplets,
  Gauge,
  Pipette,
  PlusCircle,
  ShowerHead,
  Thermometer,
  Waves,
  Wrench,
} from 'lucide-react';
import type { PlumbingServiceItem, ServiceIconKey } from '../config/siteConfig';
import { getOptimizedWorkImageVariants } from '../utils/plumbingSite';

interface ServicesSectionProps {
  services: PlumbingServiceItem[];
  onSelectService: (serviceId: string) => void;
}

function renderServiceIcon(icon: ServiceIconKey): React.ReactNode {
  const iconClass = 'w-5 h-5 text-[#1D54A6] shrink-0';
  switch (icon) {
    case 'borewell-pump':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
          aria-hidden="true"
        >
          <path d="M9 21h6" />
          <path d="M12 21V7" />
          <path d="M12 11H7.5a1.5 1.5 0 0 0-1.5 1.5v1" />
          <path d="M10 7h4" />
          <path d="M12 7l6-3" />
          <path d="M18 4l1.5 5" />
          <path d="M6 17.5a1.5 1.5 0 0 0 3 0c0-1-1.5-2.5-1.5-2.5S6 16.5 6 17.5Z" />
        </svg>
      );
    case 'tap-leak':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'pipe-leak':
      return <Wrench className={iconClass} aria-hidden="true" />;
    case 'bathroom-fitting':
      return <ShowerHead className={iconClass} aria-hidden="true" />;
    case 'kitchen-drain':
      return <Pipette className={iconClass} aria-hidden="true" />;
    case 'toilet-flush':
      return <Waves className={iconClass} aria-hidden="true" />;
    case 'water-tank':
      return <Gauge className={iconClass} aria-hidden="true" />;
    case 'geyser-line':
      return <Thermometer className={iconClass} aria-hidden="true" />;
    case 'more-other':
      return <PlusCircle className={iconClass} aria-hidden="true" />;
  }
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
}) => {
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});
  const [activatedHoverImages, setActivatedHoverImages] = React.useState<
    Record<string, boolean>
  >({});

  const activateHoverImage = (serviceId: string) => {
    setActivatedHoverImages((prev) =>
      prev[serviceId] ? prev : { ...prev, [serviceId]: true }
    );
  };

  return (
    <section id="services" className="scroll-mt-20 py-14 sm:py-16 border-b border-[#E6E2D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
            What do you need fixed?
          </h2>
          <p className="mt-2.5 text-base text-[#334766] leading-relaxed">
            Borewell and hand pump installation, submersible motor fitting, tap repair, pipe leakage, bathroom fitting, cistern, tank, and geyser work in Bareilly — select your service to pre-fill the enquiry form below.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {services.map((service) => {
            const ctaLabel = service.ctaLabel ?? 'Enquire for this repair';
            const showHoverImage = Boolean(service.imageSrc && !failedImages[service.id]);
            const shouldMountHoverImg = Boolean(
              showHoverImage && activatedHoverImages[service.id]
            );
            const variants = getOptimizedWorkImageVariants(service.imageSrc);

            return (
              <a
                key={service.id}
                href="#contact"
                onMouseEnter={() => activateHoverImage(service.id)}
                onFocus={() => activateHoverImage(service.id)}
                onClick={() => onSelectService(service.id)}
                className="group relative overflow-hidden flex flex-col justify-between p-5 rounded-xl border border-[#E3DFD7] bg-white hover:border-[#1D54A6] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <div
                  className={`relative z-10 flex flex-col justify-between h-full transition-opacity duration-200 ${
                    showHoverImage
                      ? 'group-hover:opacity-0 group-focus-visible:opacity-0'
                      : ''
                  }`}
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3.5 bg-[#F2F5FA]">
                      {renderServiceIcon(service.icon)}
                    </div>
                    <h3 className="font-display text-base font-semibold leading-snug text-[#0F1F3D] group-hover:text-[#1D54A6] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-[#334766]">
                      {service.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1D54A6]">
                    <span>{ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {showHoverImage && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 bg-[#0B1730]"
                  >
                    {shouldMountHoverImg && (
                      <picture>
                        {variants && (
                          <source
                            type="image/webp"
                            srcSet={variants.srcSet}
                            sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                          />
                        )}
                        <img
                          src={variants?.webp480 ?? service.imageSrc}
                          alt=""
                          width={480}
                          height={358}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 scale-105 group-hover:scale-100 group-focus-visible:scale-100"
                        />
                      </picture>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1730]/95 via-[#0B1730]/45 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 flex flex-col justify-end">
                      <span className="font-display text-base font-semibold leading-snug text-white">
                        {service.title}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#DCE8FA]">
                        <span>{ctaLabel}</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                )}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
