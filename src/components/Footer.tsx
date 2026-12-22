import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavLinkKey } from '../i18n/types';
import { ClinicLogo } from './ClinicLogo';

const FOOTER_NAV_ITEMS: { href: string; key: NavLinkKey }[] = [
  { href: '#ana-sayfa', key: 'home' },
  { href: '#tedavilerimiz', key: 'treatments' },
  { href: '#oncesi-sonrasi', key: 'beforeAfter' },
  { href: '#hakkimizda', key: 'about' },
  { href: '#doktorlarimiz', key: 'doctors' },
  { href: '#iletisim', key: 'contact' },
];

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071A31] text-white">
      <div className="brand-accent-bar h-[3px] w-full" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:pb-20 text-start">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a
              href="#ana-sayfa"
              aria-label={t.a11y.homeAria}
              className="inline-flex items-center"
            >
              <ClinicLogo variant="footer" />
            </a>
            <p
              dir="ltr"
              className="mt-4 text-[14px] leading-[1.65] text-[#CBD9EA] max-w-sm text-start"
            >
              {CLINIC_INFO.address}
            </p>
            <p className="mt-2 text-[13.5px] text-[#95B1CF] tabular-nums">
              {t.clinic.openingNote}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.a11y.whatsappAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#EBF2F9] hover:bg-[#104E8B] hover:border-[#104E8B] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.a11y.instagramAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#EBF2F9] hover:bg-[#104E8B] hover:border-[#104E8B] hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.phones[0].href}
                aria-label={t.a11y.phoneAria}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#EBF2F9] hover:bg-[#104E8B] hover:border-[#104E8B] hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[14px] font-semibold text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#randevu"
                  className="text-[14px] font-medium text-[#7EB6EC] hover:text-white transition-colors"
                >
                  {t.footer.bookAppointment}
                </a>
              </li>
              {FOOTER_NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#CBD9EA] hover:text-white transition-colors"
                  >
                    {t.nav.links[link.key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[14px] font-semibold text-white">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#CBD9EA]">
              {CLINIC_INFO.phones.map((item) => (
                <li key={item.label} className="flex flex-wrap items-baseline gap-2">
                  <a
                    href={item.href}
                    dir="ltr"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {item.label}
                  </a>
                  <span className="text-[12.5px] text-[#95B1CF]">
                    ({t.clinic.phoneTypes[item.typeKey]})
                  </span>
                </li>
              ))}
              <li>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {t.footer.instagramLabel}:{' '}
                  <span dir="ltr">{CLINIC_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {t.footer.mapsCta}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12.5px] text-[#95B1CF]">
          <p>{t.footer.copyright(year, CLINIC_INFO.name)}</p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
