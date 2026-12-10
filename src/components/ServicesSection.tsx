import React from 'react';
import {
  ArrowRight,
  Droplets,
  Gauge,
  Pipette,
  PlusCircle,
  ShowerHead,
  Waves,
  Wrench,
} from 'lucide-react';
import type { PlumbingServiceItem, ServiceIconKey } from '../config/siteConfig';

interface ServicesSectionProps {
  services: PlumbingServiceItem[];
  onSelectService: (serviceId: string) => void;
}

function renderServiceIcon(icon: ServiceIconKey): React.ReactNode {
  const iconClass = 'w-5 h-5 text-[#1D54A6] shrink-0';
  switch (icon) {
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
    case 'more-other':
      return <PlusCircle className={iconClass} aria-hidden="true" />;
  }
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onSelectService,
}) => {
  return (
    <section id="services" className="scroll-mt-20 py-14 sm:py-16 border-b border-[#E6E2D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
            What do you need fixed?
          </h2>
          <p className="mt-2.5 text-base text-[#334766] leading-relaxed">
            Select the plumbing issue that matches your problem to pre-fill the enquiry form below.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((service) => {
            const isOther = service.id === 'other-plumbing-work';
            return (
              <a
                key={service.id}
                href="#contact"
                onClick={() => onSelectService(service.id)}
                className={`group flex flex-col justify-between p-5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6] ${
                  isOther
                    ? 'border-dashed border-[#B7C7E2] bg-[#F6F8FC] hover:border-solid hover:border-[#1D54A6]'
                    : 'border-[#E3DFD7] bg-white hover:border-[#1D54A6]'
                }`}
              >
                <div>
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3.5 ${
                      isOther ? 'bg-white border border-[#DCE5F2]' : 'bg-[#F2F5FA]'
                    }`}
                  >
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
                  <span>{isOther ? 'Describe other issue' : 'Enquire for this repair'}</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
