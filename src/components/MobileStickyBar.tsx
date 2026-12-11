import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackCallClick, trackWhatsAppClick } from '../utils/analytics';
import { WhatsAppIcon } from './SocialIcons';

export const MobileStickyBar: React.FC = () => {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-sm border-t border-[#DCD7CD] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Quick contact bar"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={siteConfig.business.phoneHref}
          onClick={() => trackCallClick('mobile_sticky')}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold whitespace-nowrap active:scale-[0.99] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        {siteConfig.whatsapp.enabled ? (
          <a
            href={siteConfig.whatsapp.directLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('mobile_sticky')}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[50px] border border-[#0F1F3D]/25 bg-white text-[#0F1F3D] text-sm font-semibold whitespace-nowrap active:scale-[0.99] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#1D54A6]" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <a
            href={siteConfig.business.emailHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[50px] border border-[#0F1F3D]/25 bg-white text-[#0F1F3D] text-sm font-semibold whitespace-nowrap active:scale-[0.99] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
          >
            <Mail className="w-4 h-4 shrink-0 text-[#1D54A6]" aria-hidden="true" />
            <span>Email</span>
          </a>
        )}
      </div>
    </div>
  );
};
