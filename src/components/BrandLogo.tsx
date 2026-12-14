import React, { useState } from 'react';
import { ThemeMode } from '../types/medflow';

interface BrandLogoProps {
  theme: ThemeMode;
  size?: 'sm' | 'md' | 'lg';
}

const DARK_THEME_WHITE_IMAGE = '/assets/aistudio/1797224820283_924aef44.jpg';
const LIGHT_THEME_DARK_IMAGE = '/assets/aistudio/1797224824006_a51c3898.jpg';

export const BrandLogo: React.FC<BrandLogoProps> = ({ theme, size = 'md' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'lg'
        ? 'h-11 w-11'
        : 'h-9 w-9';

  // User requirement:
  // "Use the white image if it's dark mode and the dark picture if it's light theme."
  const src = theme === 'dark' ? DARK_THEME_WHITE_IMAGE : LIGHT_THEME_DARK_IMAGE;

  if (imgFailed) {
    return (
      <div
        className={`${dims} shrink-0 rounded-xl flex items-center justify-center font-display font-bold text-sm tracking-tight ${
          theme === 'dark'
            ? 'bg-white text-slate-950'
            : 'bg-[#081529] text-teal-400'
        }`}
        aria-label="MedFlow ZW"
      >
        MF
      </div>
    );
  }

  return (
    <div
      className={`${dims} shrink-0 rounded-xl overflow-hidden flex items-center justify-center transition-colors duration-200 ${
        theme === 'dark'
          ? 'bg-white ring-1 ring-white/20'
          : 'bg-transparent'
      }`}
    >
      <img
        src={src}
        alt="MedFlow ZW Logo"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${
          theme === 'light' ? 'scale-[1.22] mix-blend-multiply' : 'scale-[1.08]'
        }`}
      />
    </div>
  );
};
