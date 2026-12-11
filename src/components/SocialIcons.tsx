import React from 'react';
import { MapPin } from 'lucide-react';
import type { ActiveSocialLink, SocialPlatformKey } from '../utils/plumbingSite';
import { trackWhatsAppClick } from '../utils/analytics';

interface SocialIconsProps {
  links: ActiveSocialLink[];
  variant?: 'light' | 'dark';
  className?: string;
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.5c.3 1.7 1.8 3.2 3.5 3.5l1.2-1.2c.2-.2.5-.2.7-.1l1.4.7c.2.1.3.4.3.6-.1 1-.9 1.8-1.9 1.8-2.9 0-5.5-2.6-5.5-5.5 0-1 .8-1.8 1.8-1.9.2 0 .5.1.6.3l.7 1.4c.1.2.1.5-.1.7L9.5 9.5z" />
  </svg>
);

function renderPlatformIcon(key: SocialPlatformKey): React.ReactNode {
  switch (key) {
    case 'whatsapp':
      return <WhatsAppIcon className="w-5 h-5" />;
    case 'googleBusinessProfile':
      return <MapPin className="w-5 h-5" aria-hidden="true" />;
    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'youtube':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <path d="M4 4l16 16" />
          <path d="M20 4L4 20" />
        </svg>
      );
  }
}

export const SocialIcons: React.FC<SocialIconsProps> = ({
  links,
  variant = 'light',
  className = '',
}) => {
  if (links.length === 0) return null;

  const buttonClasses =
    variant === 'dark'
      ? 'inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400'
      : 'inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-[#DCD7CD] bg-white text-[#0F1F3D] hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]';

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`.trim()}>
      {links.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          onClick={() => {
            if (item.key === 'whatsapp') {
              trackWhatsAppClick('social_icons');
            }
          }}
          className={buttonClasses}
        >
          {renderPlatformIcon(item.key)}
        </a>
      ))}
    </div>
  );
};
