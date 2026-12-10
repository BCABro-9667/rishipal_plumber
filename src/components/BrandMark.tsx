import React from 'react';

interface BrandMarkProps {
  name: string;
  subtitle: string;
  inverted?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  name,
  subtitle,
  inverted = false,
}) => {
  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <span
        className={
          inverted
            ? 'inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FAF9F6] p-1.5 shrink-0'
            : 'inline-flex items-center justify-center w-9 h-9 shrink-0'
        }
      >
        <img
          src="/assets/aistudio/logo_6be98e73.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain block"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-bold tracking-tight whitespace-nowrap ${
            inverted ? 'text-white' : 'text-[#0F1F3D]'
          }`}
        >
          {name}
        </span>
        <span
          className={`mt-1 text-xs font-medium tracking-normal whitespace-nowrap ${
            inverted ? 'text-slate-300' : 'text-[#334766]'
          }`}
        >
          {subtitle}
        </span>
      </span>
    </span>
  );
};
