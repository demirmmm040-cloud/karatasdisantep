import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinic';
import { ClinicLogo } from './ClinicLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#06232C] text-white">
      <div className="brand-accent-bar h-[3px] w-full" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a
              href="#ana-sayfa"
              aria-label={`${CLINIC_INFO.name} Ana Sayfa`}
              className="inline-flex items-center"
            >
              <ClinicLogo variant="footer" />
            </a>
            <p className="mt-4 text-[14px] leading-[1.65] text-[#CBE4EA] max-w-sm">
              {CLINIC_INFO.address}
            </p>
            <p className="mt-2 text-[13.5px] text-[#9CC6D1] tabular-nums">
              {CLINIC_INFO.openingNote}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={CLINIC_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#E2F3F7] hover:bg-[#0B7E96] hover:border-[#0B7E96] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#E2F3F7] hover:bg-[#0B7E96] hover:border-[#0B7E96] hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={CLINIC_INFO.phones[0].href}
                aria-label="Telefon ile ara"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-[#E2F3F7] hover:bg-[#0B7E96] hover:border-[#0B7E96] hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[14px] font-semibold text-white">
              Hızlı Bağlantılar
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#randevu"
                  className="text-[14px] font-medium text-[#6FD3E3] hover:text-white transition-colors"
                >
                  Randevu Al
                </a>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#CBE4EA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[14px] font-semibold text-white">İletişim</h3>
            <ul className="mt-4 space-y-3 text-[14px] text-[#CBE4EA]">
              {CLINIC_INFO.phones.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {item.label}
                  </a>
                  <span className="ml-2 text-[12.5px] text-[#9CC6D1]">
                    ({item.type})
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
                  Instagram: {CLINIC_INFO.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Google Haritalar&apos;da Görüntüle
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[12.5px] text-[#9CC6D1]">
          <p>
            © {year} {CLINIC_INFO.name}. Tüm hakları saklıdır.
          </p>
          <p>
            Bu site genel bilgilendirme amaçlıdır; tanı ve tedavi için hekim
            muayenesi esastır.
          </p>
        </div>
      </div>
    </footer>
  );
}
