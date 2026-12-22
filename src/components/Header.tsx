import { useEffect, useState } from 'react';
import { CalendarDays, Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavLinkKey } from '../i18n/types';
import { ClinicLogo } from './ClinicLogo';
import { LanguageSwitcher } from './LanguageSwitcher';

const NAV_ITEMS: { href: string; key: NavLinkKey }[] = [
  { href: '#ana-sayfa', key: 'home' },
  { href: '#tedavilerimiz', key: 'treatments' },
  { href: '#oncesi-sonrasi', key: 'beforeAfter' },
  { href: '#hakkimizda', key: 'about' },
  { href: '#doktorlarimiz', key: 'doctors' },
  { href: '#iletisim', key: 'contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#C6D6E8] shadow-xs'
          : 'bg-white/95 backdrop-blur-sm border-b border-[#D6E1EE]'
      }`}
    >
      <div className="mx-auto flex h-14 lg:h-18 max-w-6xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
        <a
          href="#ana-sayfa"
          aria-label={t.a11y.homeAria}
          className="inline-flex items-center shrink-0 whitespace-nowrap"
          onClick={() => setMobileOpen(false)}
        >
          <ClinicLogo variant="header" />
        </a>

        <nav
          aria-label={t.a11y.mainNav}
          className="hidden lg:flex items-center gap-4 xl:gap-5"
        >
          {NAV_ITEMS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13.5px] xl:text-[14px] font-medium text-[#3B516B] hover:text-[#104E8B] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:start-0 after:h-[2px] after:w-0 after:bg-[#104E8B] after:transition-all after:duration-200 hover:after:w-full"
            >
              {t.nav.links[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:inline-flex">
            <LanguageSwitcher />
          </div>
          <div className="inline-flex lg:hidden">
            <LanguageSwitcher compact />
          </div>

          <a
            href={CLINIC_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.a11y.instagramAria}
            title={CLINIC_INFO.instagramHandle}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#C6D6E8] bg-[#F5F8FC] text-[#104E8B] hover:bg-[#104E8B] hover:border-[#104E8B] hover:text-white transition-colors shrink-0"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#randevu"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#104E8B] px-3.5 py-2 text-[13px] xl:text-[13.5px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors whitespace-nowrap shrink-0"
          >
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.bookNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? t.a11y.closeMenu : t.a11y.openMenu}
            className="inline-flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-[#C6D6E8] text-[#0D1F35] hover:bg-[#F2F6FB] transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#C6D6E8] bg-white px-4 pt-3 pb-6 shadow-lg"
        >
          <nav aria-label={t.a11y.mobileNav} className="flex flex-col">
            {NAV_ITEMS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center border-b border-[#EDF3FA] text-[15px] font-medium text-[#0D1F35] hover:text-[#104E8B] transition-colors text-start"
              >
                {t.nav.links[link.key]}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href="#randevu"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#104E8B] px-4 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.bookRequest}</span>
            </a>
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#104E8B] bg-[#EDF3FA] px-4 py-2.5 text-[14.5px] font-semibold text-[#0B3B6B] hover:bg-[#DCE7F3] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.whatsappContact}</span>
            </a>
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#C6D6E8] bg-white px-4 py-2.5 text-[14.5px] font-semibold text-[#0D1F35] hover:border-[#104E8B] hover:text-[#104E8B] transition-colors"
            >
              <Instagram className="h-4 w-4 text-[#104E8B]" aria-hidden="true" />
              <span>
                {t.footer.instagramLabel}:{' '}
                <span dir="ltr">{CLINIC_INFO.instagramHandle}</span>
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
