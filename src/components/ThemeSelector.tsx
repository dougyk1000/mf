import React from 'react';
import { RiComputerLine, RiMoonLine, RiSunLine } from '@remixicon/react';
import { ThemePreference } from '../types/medflow';

interface ThemeSelectorProps {
  preference: ThemePreference;
  onChange: (next: ThemePreference) => void;
  compact?: boolean;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ preference, onChange, compact = false }) => {
  const options: { id: ThemePreference; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'light', label: 'Light', icon: RiSunLine },
    { id: 'dark', label: 'Dark', icon: RiMoonLine },
    { id: 'system', label: 'System', icon: RiComputerLine },
  ];

  return (
    <div
      role="group"
      aria-label="Color theme preference"
      className="inline-flex items-center p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900 shrink-0"
    >
      {options.map((opt) => {
        const Icon = opt.icon;
        const active = preference === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            aria-label={`Use ${opt.label} theme`}
            onClick={() => onChange(opt.id)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              active
                ? 'bg-white dark:bg-[#162238] text-slate-900 dark:text-slate-50 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Icon
              className={`w-3.5 h-3.5 shrink-0 ${
                active && opt.id === 'light'
                  ? 'text-amber-500'
                  : active && opt.id === 'dark'
                    ? 'text-teal-400'
                    : ''
              }`}
              aria-hidden="true"
            />
            <span className={compact ? 'hidden sm:inline' : ''}>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};
