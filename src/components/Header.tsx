import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackCallClick } from '../utils/analytics';
import { BrandMark } from './BrandMark';

const NAV_ITEMS = [
  { label: 'Services', href: '#services' },
  { label: 'My Works', href: '#my-works' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="relative md:sticky md:top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E6E2D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#top"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D54A6] shrink-0"
          aria-label={`${siteConfig.business.displayName} — ${siteConfig.business.roleSubtitle}`}
        >
          <BrandMark
            name={siteConfig.business.displayName}
            subtitle={siteConfig.business.roleSubtitle}
          />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#334766]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 whitespace-nowrap shrink-0 hover:text-[#0F1F3D] hover:underline underline-offset-4 decoration-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D54A6] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={siteConfig.business.phoneHref}
            onClick={() => trackCallClick('header')}
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#174488] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Rishipal</span>
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-[#DCD7CD] bg-white text-[#0F1F3D] hover:border-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6] cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E6E2D8] bg-[#FAF9F6] px-4 py-3"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] px-3 flex items-center text-base font-medium text-[#0F1F3D] rounded-lg hover:bg-[#F2F0EB] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={siteConfig.business.phoneHref}
              onClick={() => {
                trackCallClick('header_mobile');
                setMobileMenuOpen(false);
              }}
              className="mt-2 min-h-[44px] px-5 inline-flex items-center justify-center gap-2 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold hover:bg-[#174488] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call Rishipal ({siteConfig.business.mobileDisplay})</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
