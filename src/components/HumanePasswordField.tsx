import React, { useId, useState } from 'react';
import { RiCheckboxCircleLine, RiEyeLine, RiEyeOffLine, RiFileCopyLine, RiKey2Line } from '@remixicon/react';

interface HumanePasswordFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  minLength?: number;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  allowGenerator?: boolean;
  helperText?: string;
}

const COMMON_BREACHED_PASSWORDS = new Set([
  'password',
  'password123',
  '123456',
  '12345678',
  '123456789',
  'qwerty',
  'qwerty123',
  'admin',
  'admin123',
  'letmein',
  'welcome',
  'medflow',
  'medflow123',
  'zimbabwe',
  'harare123',
  'changeme',
  'passw0rd',
  'iloveyou',
]);

const PASSPHRASE_WORDS = [
  'cedar', 'river', 'msasa', 'granite', 'harare', 'lantern', 'harbor', 'summit',
  'baobab', 'horizon', 'copper', 'meadow', 'silver', 'valley', 'beacon', 'forest',
  'compass', 'sunrise', 'quartz', 'willow', 'acacia', 'canyon', 'breeze', 'bridge',
];

function randomInt(max: number): number {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function generateStrongPassword(): string {
  const chars = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%';
  let out = '';
  for (let i = 0; i < 16; i++) {
    out += chars[randomInt(chars.length)];
  }
  return out;
}

function generateMemorablePassphrase(): string {
  const picked: string[] = [];
  for (let i = 0; i < 4; i++) {
    picked.push(PASSPHRASE_WORDS[randomInt(PASSPHRASE_WORDS.length)]);
  }
  const suffix = String(10 + randomInt(89));
  return `${picked.join('-')}-${suffix}`;
}

function formatGroupedPreview(raw: string): string {
  if (!raw || raw.includes('-')) return raw;
  return raw.match(/.{1,4}/g)?.join(' ') ?? raw;
}

export const HumanePasswordField: React.FC<HumanePasswordFieldProps> = ({
  label,
  value,
  onChange,
  minLength = 8,
  placeholder = 'Use 8+ characters or a memorable passphrase',
  autoComplete = 'new-password',
  required = true,
  allowGenerator = true,
  helperText,
}) => {
  const inputId = useId();
  const statusId = useId();
  const [visible, setVisible] = useState(false);
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);

  const normalized = value.trim().toLowerCase();
  const isBreached = normalized.length > 0 && COMMON_BREACHED_PASSWORDS.has(normalized);
  const meetsMin = value.length >= minLength;
  const hasGoodLength = value.length >= Math.max(12, minLength + 2);

  let statusTone = 'text-slate-500 dark:text-slate-400';
  let statusText =
    helperText || `Use at least ${minLength} characters or a memorable multi-word passphrase.`;

  if (value.length > 0 || touched) {
    if (value.length === 0) {
      statusText = `Enter a password of at least ${minLength} characters.`;
    } else if (isBreached) {
      statusTone = 'text-amber-700 dark:text-amber-400';
      statusText = 'This is a very common password. Choose something more unique or generate one below.';
    } else if (!meetsMin) {
      statusTone = 'text-amber-700 dark:text-amber-400';
      statusText = `Add ${minLength - value.length} more character${minLength - value.length === 1 ? '' : 's'} for a safer password.`;
    } else if (hasGoodLength) {
      statusTone = 'text-emerald-700 dark:text-emerald-400';
      statusText = 'Strong length — ready to save safely.';
    } else {
      statusTone = 'text-teal-700 dark:text-teal-400';
      statusText = 'Good length. Longer passphrases add extra resilience.';
    }
  }

  const handleGenerate = (mode: 'random' | 'passphrase') => {
    const generated = mode === 'random' ? generateStrongPassword() : generateMemorablePassphrase();
    onChange(generated);
    setVisible(true);
    setTouched(true);
  };

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="block text-xs font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
        {allowGenerator && (
          <div className="flex items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => handleGenerate('passphrase')}
              className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 hover:underline font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              <RiKey2Line className="w-3 h-3" aria-hidden="true" />
              Suggest passphrase
            </button>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <button
              type="button"
              onClick={() => handleGenerate('random')}
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:underline font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              Random key
            </button>
          </div>
        )}
      </div>

      <div className="relative">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          aria-describedby={statusId}
          value={value}
          onBlur={() => setTouched(true)}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-3 pr-20 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {value.length > 0 && allowGenerator && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy generated password"
              title="Copy password"
              className="p-1.5 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              {copied ? (
                <RiCheckboxCircleLine className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <RiFileCopyLine className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="p-1.5 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            {visible ? <RiEyeOffLine className="w-4 h-4" aria-hidden="true" /> : <RiEyeLine className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {visible && value.length >= 12 && !value.includes('-') && (
        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 px-1">
          Readable check: {formatGroupedPreview(value)}
        </div>
      )}

      <div id={statusId} aria-live="polite" className={`text-[11px] leading-relaxed ${statusTone}`}>
        {statusText}
      </div>
    </div>
  );
};
