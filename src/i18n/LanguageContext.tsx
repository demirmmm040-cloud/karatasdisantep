import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ar } from './translations/ar';
import { en } from './translations/en';
import { tr } from './translations/tr';
import type { Locale, TextDir, TranslationDict } from './types';

const STORAGE_KEY = 'karatas_dental_locale_v1';

const DICTIONARIES: Record<Locale, TranslationDict> = {
  tr,
  en,
  ar,
};

function isValidLocale(value: string | null | undefined): value is Locale {
  return value === 'tr' || value === 'en' || value === 'ar';
}

function getInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'tr';
  try {
    const paramLang = new URLSearchParams(window.location.search).get('lang');
    if (isValidLocale(paramLang)) {
      return paramLang;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return 'tr';
}

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute('content', content);
  }
}

interface LanguageContextValue {
  locale: Locale;
  dir: TextDir;
  isRtl: boolean;
  setLocale: (next: Locale) => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota errors
    }
    try {
      const url = new URL(window.location.href);
      if (next === 'tr') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', next);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API errors inside restricted frames
    }
  }, []);

  const t = DICTIONARIES[locale];
  const dir = t.dir;
  const isRtl = dir === 'rtl';

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = t.seo.title;

    setMetaContent('meta[name="description"]', t.seo.description);
    setMetaContent('meta[property="og:title"]', t.seo.title);
    setMetaContent('meta[property="og:description"]', t.seo.ogDescription);
    setMetaContent('meta[property="og:locale"]', t.ogLocale);
    setMetaContent('meta[name="twitter:title"]', t.seo.title);
    setMetaContent('meta[name="twitter:description"]', t.seo.ogDescription);

    try {
      const base = `${window.location.origin}${window.location.pathname}`;
      const hreflangMap: Record<string, string> = {
        tr: base,
        en: `${base}?lang=en`,
        ar: `${base}?lang=ar`,
        'x-default': base,
      };
      Object.entries(hreflangMap).forEach(([code, href]) => {
        let link = document.querySelector(
          `link[rel="alternate"][hreflang="${code}"]`,
        );
        if (!link) {
          link = document.createElement('link');
          link.setAttribute('rel', 'alternate');
          link.setAttribute('hreflang', code);
          document.head.appendChild(link);
        }
        link.setAttribute('href', href);
      });
    } catch {
      // Ignore URL resolution errors
    }
  }, [locale, dir, t]);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, dir, isRtl, setLocale, t }),
    [locale, dir, isRtl, setLocale, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
