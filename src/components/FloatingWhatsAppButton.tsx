import { MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

export function FloatingWhatsAppButton() {
  const { t } = useLanguage();

  return (
    <a
      href={CLINIC_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.a11y.whatsappAria}
      className="hidden md:inline-flex fixed bottom-6 end-6 z-40 items-center gap-2.5 rounded-full border border-white/30 bg-[#104E8B] px-5 py-3 text-[14.5px] font-semibold text-white shadow-[0_8px_24px_rgba(7,26,49,0.32)] hover:bg-[#0B3B6B] transition-colors"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{t.floating.whatsapp}</span>
    </a>
  );
}
