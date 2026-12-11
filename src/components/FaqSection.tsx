import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../config/siteConfig';

interface FaqSectionProps {
  faqs: FaqItem[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ faqs }) => {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faqs" className="scroll-mt-20 py-14 sm:py-16 border-b border-[#E6E2D8] bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
          Frequently asked questions
        </h2>
        <p className="mt-2.5 text-base text-[#334766]">
          Practical details on arranging a plumbing visit and sharing your problem in Bareilly.
        </p>

        <div className="mt-8 divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div key={faq.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left font-display text-base sm:text-lg font-semibold text-[#0F1F3D] hover:text-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6] rounded-sm"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#334766] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D54A6]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#334766]"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
