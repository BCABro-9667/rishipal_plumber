import React from 'react';
import { Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackCallClick } from '../utils/analytics';

export const MobileStickyBar: React.FC = () => {
  return (
    <div
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 md:hidden"
      role="region"
      aria-label="Quick call button"
    >
      <div className="relative inline-flex items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#1D54A6]/40 animate-ping motion-reduce:animate-none pointer-events-none"
        />
        <a
          href={siteConfig.business.phoneHref}
          onClick={() => trackCallClick('mobile_sticky')}
          aria-label={`Call ${siteConfig.business.displayName} (${siteConfig.business.mobileDisplay})`}
          title={`Call ${siteConfig.business.mobileDisplay}`}
          className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#1D54A6] text-white shadow-lg shadow-[#0F1F3D]/25 hover:bg-[#174488] active:scale-95 transition-colors animate-call-blink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
        >
          <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
