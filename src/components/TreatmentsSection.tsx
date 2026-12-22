import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarDays, MessageCircle, X } from 'lucide-react';
import {
  CLINIC_INFO,
  TREATMENT_CATEGORIES,
  TREATMENTS,
  type TreatmentCategory,
  type TreatmentItem,
} from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppointmentPreset } from './AppointmentSection';

interface TreatmentsSectionProps {
  onBookTreatment: (preset: AppointmentPreset) => void;
}

function TreatmentCardMedia({
  treatment,
  alt,
  fallbackTitle,
}: {
  treatment: TreatmentItem;
  alt: string;
  fallbackTitle: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={treatment.imageSrc}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#EDF3FA] p-6 text-center">
      <span className="text-sm font-semibold text-[#104E8B]">
        {fallbackTitle}
      </span>
    </div>
  );
}

export function TreatmentsSection({ onBookTreatment }: TreatmentsSectionProps) {
  const { t } = useLanguage();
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

  const selectedCopy = selectedTreatment
    ? t.treatments.items[selectedTreatment.id]
    : null;

  return (
    <section
      id="tedavilerimiz"
      aria-labelledby="treatments-heading"
      className="bg-[#F2F6FB] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl text-start">
            <h2
              id="treatments-heading"
              className="text-[28px] sm:text-[36px] font-semibold text-[#0D1F35]"
            >
              {t.treatments.heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3B516B]">
              {t.treatments.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.a11y.treatmentCategories}
            className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            <div className="inline-flex items-center gap-1 rounded-lg bg-[#DCE7F3] p-1">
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
                        ? 'bg-white text-[#0B3B6B] shadow-xs'
                        : 'text-[#3B516B] hover:text-[#0D1F35]'
                    }`}
                  >
                    {t.treatments.categories[category.id]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredTreatments.map((treatment) => {
            const copy = t.treatments.items[treatment.id];
            return (
              <article
                key={treatment.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#C6D6E8] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#104E8B]/50 hover:shadow-md text-start"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#EBF2F9] bg-[#F5F8FC]">
                  <TreatmentCardMedia
                    treatment={treatment}
                    alt={copy.imageAlt}
                    fallbackTitle={copy.title}
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[12px] font-medium text-[#59708A]">
                    {t.treatments.categories[treatment.category]}
                  </span>
                  <h3 className="mt-1.5 text-[17px] font-semibold text-[#0D1F35]">
                    {copy.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] leading-[1.62] text-[#3B516B]">
                    {copy.shortDescription}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedTreatment(treatment)}
                    className="mt-4 inline-flex min-h-[38px] items-center gap-1.5 text-[13.5px] font-semibold text-[#104E8B] hover:text-[#0B3B6B] hover:underline underline-offset-4 self-start cursor-pointer"
                  >
                    <span>{t.treatments.detailsCta}</span>
                    <ArrowUpRight
                      className="h-4 w-4 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 border-t border-[#C6D6E8] pt-5 text-[13px] leading-[1.6] text-[#4C637D] max-w-4xl text-start">
          {t.treatments.note}
        </p>
      </div>

      {selectedTreatment && selectedCopy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/60 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedTreatment(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl border border-[#C6D6E8] text-start"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F2F6FB]">
              <TreatmentCardMedia
                treatment={selectedTreatment}
                alt={selectedCopy.imageAlt}
                fallbackTitle={selectedCopy.title}
              />
              <button
                type="button"
                onClick={() => setSelectedTreatment(null)}
                aria-label={t.a11y.closeModal}
                className="absolute top-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0D1F35] shadow-sm border border-[#C6D6E8] hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-[12.5px] font-medium text-[#59708A]">
                {t.treatments.categories[selectedTreatment.category]}
              </p>
              <h3
                id="treatment-modal-title"
                className="mt-1 text-[22px] font-bold text-[#0D1F35]"
              >
                {selectedCopy.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#3B516B]">
                {selectedCopy.detailDescription}
              </p>
              <p className="mt-3 text-[13px] leading-[1.55] text-[#59708A]">
                {t.treatments.modalNote}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const chosenId = selectedTreatment.id;
                    setSelectedTreatment(null);
                    onBookTreatment({ reasonId: chosenId });
                  }}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#104E8B] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors cursor-pointer"
                >
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span>{t.treatments.modalBookCta}</span>
                </button>
                <a
                  href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
                    t.treatments.whatsappPrompt(selectedCopy.title),
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#104E8B] bg-[#EDF3FA] px-4 py-2.5 text-[14px] font-semibold text-[#0B3B6B] hover:bg-[#DCE7F3] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.treatments.modalWhatsappCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
