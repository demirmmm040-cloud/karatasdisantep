import { MessageCircle, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';

export function MobileStickyBar() {
  return (
    <div
      role="navigation"
      aria-label="Hızlı iletişim çubuğu"
      className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-white/98 backdrop-blur-md border-t border-[#CFE6EC] px-3 py-2 shadow-[0_-4px_16px_rgba(8,46,58,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={CLINIC_INFO.phones[0].href}
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0B7E96] text-[14px] font-semibold text-white active:bg-[#075C6E] transition-colors"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Telefon</span>
        </a>
        <a
          href={CLINIC_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#075C6E] text-[14px] font-semibold text-white active:bg-[#054755] transition-colors"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
