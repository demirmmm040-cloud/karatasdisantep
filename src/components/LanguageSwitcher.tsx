import { useLanguage } from '../i18n/LanguageContext';
import type { Locale } from '../i18n/types';

const LOCALE_OPTIONS: { code: Locale; label: string; ariaLabel: string }[] = [
  { code: 'tr', label: 'TR', ariaLabel: 'Türkçe' },
  { code: 'en', label: 'EN', ariaLabel: 'English' },
  { code: 'ar', label: 'AR', ariaLabel: 'العربية' },
];

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.a11y.languageSwitcher}
      dir="ltr"
      className={`inline-flex items-center rounded-lg border border-[#C6D6E8] bg-[#F5F8FC] p-0.5 shrink-0 ${
        compact ? 'gap-0.5' : 'gap-0.5'
      }`}
    >
      {LOCALE_OPTIONS.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-pressed={active}
            aria-label={opt.ariaLabel}
            lang={opt.code}
            className={`rounded-md font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              compact ? 'px-2 py-1 text-[11.5px]' : 'px-2.5 py-1 text-[12px]'
            } ${
              active
                ? 'bg-[#104E8B] text-white shadow-xs'
                : 'text-[#3B516B] hover:bg-white hover:text-[#0D1F35]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
