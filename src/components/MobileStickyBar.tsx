import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

export function MobileStickyBar() {
  const { t } = useLanguage();

  return (
    <div
      role="navigation"
      aria-label={t.a11y.quickContactBar}
      className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-white/98 backdrop-blur-md border-t border-[#C6D6E8] px-3 py-2 shadow-[0_-4px_16px_rgba(11,37,69,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={CLINIC_INFO.phones[0].href}
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#104E8B] text-[14px] font-semibold text-white active:bg-[#0B3B6B] transition-colors"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.floating.phone}</span>
        </a>
        <a
          href={CLINIC_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0B3B6B] text-[14px] font-semibold text-white active:bg-[#082d52] transition-colors"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.floating.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
