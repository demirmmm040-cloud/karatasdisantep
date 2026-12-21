import { useEffect, useState } from 'react';
import { CalendarDays, Menu, MessageCircle, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinic';
import { ClinicLogo } from './ClinicLogo';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
          ? 'bg-white/95 backdrop-blur-md border-b border-[#CFE6EC] shadow-xs'
          : 'bg-white/95 backdrop-blur-sm border-b border-[#D9ECF1]'
      }`}
    >
      <div className="mx-auto flex h-14 lg:h-18 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a
          href="#ana-sayfa"
          aria-label={`${CLINIC_INFO.name} Ana Sayfa`}
          className="inline-flex items-center shrink-0 whitespace-nowrap"
          onClick={() => setMobileOpen(false)}
        >
          <ClinicLogo variant="header" />
        </a>

        <nav
          aria-label="Ana menü"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-[#3A5965] hover:text-[#0B7E96] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#0B7E96] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="#randevu"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#0B7E96] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-[#075C6E] transition-colors whitespace-nowrap shrink-0"
          >
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Randevu Al</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#CFE6EC] text-[#0B2A35] hover:bg-[#F0F8FA] transition-colors"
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
          className="lg:hidden border-t border-[#CFE6EC] bg-white px-4 pt-3 pb-6 shadow-lg"
        >
          <nav aria-label="Mobil menü" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center border-b border-[#EAF6F9] text-[15px] font-medium text-[#0B2A35] hover:text-[#0B7E96] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href="#randevu"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B7E96] px-4 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#075C6E] transition-colors"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <span>Randevu Talebi Oluştur</span>
            </a>
            <a
              href={CLINIC_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#0B7E96] bg-[#EAF6F9] px-4 py-2.5 text-[14.5px] font-semibold text-[#075C6E] hover:bg-[#D9EFF4] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp ile İletişime Geç</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
