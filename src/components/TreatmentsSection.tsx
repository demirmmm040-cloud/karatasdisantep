import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, MessageCircle, X } from 'lucide-react';
import {
  CLINIC_INFO,
  TREATMENT_CATEGORIES,
  TREATMENTS,
  type TreatmentCategory,
  type TreatmentItem,
} from '../data/clinic';
import type { AppointmentPreset } from './AppointmentSection';

interface TreatmentsSectionProps {
  onBookTreatment: (preset: AppointmentPreset) => void;
}

function TreatmentCardMedia({ treatment }: { treatment: TreatmentItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={treatment.imageSrc}
        alt={treatment.imageAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#EAF6F9] p-6 text-center">
      <span className="text-sm font-semibold text-[#0B7E96]">
        {treatment.title}
      </span>
    </div>
  );
}

export function TreatmentsSection({ onBookTreatment }: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem | null>(
    null,
  );

  const filteredTreatments =
    activeCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedTreatment) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTreatment(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedTreatment]);

  return (
    <section
      id="tedavilerimiz"
      aria-labelledby="treatments-heading"
      className="bg-[#F0F8FA] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              id="treatments-heading"
              className="text-[28px] sm:text-[36px] font-semibold text-[#0B2A35]"
            >
              Ağız ve Diş Sağlığınız İçin Tedaviler
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3A5965]">
              Sık merak edilen genel ağız ve diş sağlığı uygulamaları hakkında
              kısa bilgilere aşağıdan ulaşabilirsiniz.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Tedavi kategorileri"
            className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            <div className="inline-flex items-center gap-1 rounded-lg bg-[#DCF0F4] p-1">
              {TREATMENT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-md px-3.5 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#075C6E] shadow-xs'
                        : 'text-[#3A5965] hover:text-[#0B2A35]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredTreatments.map((treatment) => (
            <article
              key={treatment.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#CFE6EC] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B7E96]/50 hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E6F4F7] bg-[#F3FAFC]">
                <TreatmentCardMedia treatment={treatment} />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[12px] font-medium text-[#5B7A86]">
                  {treatment.categoryLabel}
                </span>
                <h3 className="mt-1.5 text-[17px] font-semibold text-[#0B2A35]">
                  {treatment.title}
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-[1.62] text-[#3A5965]">
                  {treatment.shortDescription}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedTreatment(treatment)}
                  className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 text-[13.5px] font-semibold text-[#0B7E96] hover:text-[#075C6E] hover:underline underline-offset-4 self-start cursor-pointer"
                >
                  <span>Detaylı Bilgi</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 border-t border-[#CFE6EC] pt-5 text-[13px] leading-[1.6] text-[#4E6E7A] max-w-4xl">
          Bilgilendirme notu: Yukarıdaki başlıklar genel ağız ve diş sağlığı
          tedavileri hakkında bilgi amaçlı sunulmaktadır. Kliniğimizde uygulanan
          güncel hizmet kapsamı ve kişisel tedavi planlaması için lütfen telefon
          veya WhatsApp üzerinden bizimle iletişime geçiniz.
        </p>
      </div>

      {selectedTreatment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#082E3A]/60 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedTreatment(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#CFE6EC]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F0F8FA]">
              <TreatmentCardMedia treatment={selectedTreatment} />
              <button
                type="button"
                onClick={() => setSelectedTreatment(null)}
                aria-label="Pencereyi kapat"
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0B2A35] shadow-sm border border-[#CFE6EC] hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-[12.5px] font-medium text-[#5B7A86]">
                {selectedTreatment.categoryLabel}
              </p>
              <h3
                id="treatment-modal-title"
                className="mt-1 text-[22px] font-bold text-[#0B2A35]"
              >
                {selectedTreatment.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#3A5965]">
                {selectedTreatment.detailDescription}
              </p>
              <p className="mt-3 text-[13px] leading-[1.55] text-[#5B7A86]">
                Güncel hizmet uygunluğu ve muayene bilgisi için doğrudan
                randevu talebi oluşturabilirsiniz.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const chosen = selectedTreatment.title;
                    setSelectedTreatment(null);
                    onBookTreatment({ reason: chosen });
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B7E96] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#075C6E] transition-colors cursor-pointer"
                >
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span>Bu Konuyla Randevu Al</span>
                </button>
                <a
                  href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
                    `Merhaba, ${selectedTreatment.title} hakkında bilgi almak istiyorum.`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#0B7E96] bg-[#EAF6F9] px-4 py-2.5 text-[14px] font-semibold text-[#075C6E] hover:bg-[#D8EEF3] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp&apos;tan Sor</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
