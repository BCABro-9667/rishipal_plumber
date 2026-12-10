import React from 'react';
import { siteConfig } from '../config/siteConfig';
import type { ActiveSocialLink } from '../utils/plumbingSite';
import { BrandMark } from './BrandMark';
import { SocialIcons } from './SocialIcons';

interface FooterProps {
  socialLinks: ActiveSocialLink[];
}

export const Footer: React.FC<FooterProps> = ({ socialLinks }) => {
  return (
    <footer className="bg-[#0F1F3D] text-slate-200 pt-12 pb-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <BrandMark
              name={siteConfig.business.displayName}
              subtitle={siteConfig.business.roleSubtitle}
              inverted
            />
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              {siteConfig.business.description}. Service area:{' '}
              {siteConfig.business.serviceAreaLabel}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Quick links
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#my-works" className="hover:text-white transition-colors">
                  My Works
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-white transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-white transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white">
              Direct contact
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={siteConfig.business.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {siteConfig.business.mobileDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.business.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.business.email}
                </a>
              </li>
              {siteConfig.whatsapp.enabled && (
                <li>
                  <a
                    href={siteConfig.whatsapp.directLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp enquiry
                  </a>
                </li>
              )}
            </ul>

            {socialLinks.length > 0 && (
              <div className="mt-5">
                <SocialIcons links={socialLinks} variant="dark" />
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
          <p>
            {siteConfig.business.displayName} · {siteConfig.business.serviceAreaLabel}
          </p>
          <p>Local plumbing repairs and installations</p>
        </div>
      </div>
    </footer>
  );
};
