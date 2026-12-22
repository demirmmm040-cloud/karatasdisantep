import { useState } from 'react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import { ClinicLogo } from './ClinicLogo';

export function AboutSection() {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="hakkimizda"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#C6D6E8] bg-[#F2F6FB] shadow-sm">
              {!imageError ? (
                <img
                  src={CLINIC_IMAGES.reception}
                  alt={t.a11y.receptionImageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#EDF3FA] p-8 text-center">
                  <span dir="ltr" className="text-base font-semibold text-[#0D1F35]">
                    {CLINIC_INFO.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 text-start">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
              <ClinicLogo variant="showcase" />
              <div>
                <p className="text-[13px] font-semibold text-[#104E8B]">
                  {t.about.eyebrow}
                </p>
                <h2
                  id="about-heading"
                  className="mt-1 text-[26px] sm:text-[32px] font-semibold text-[#0D1F35] leading-tight"
                >
                  {t.about.heading}
                </h2>
              </div>
            </div>

            <div className="space-y-4 text-[15.5px] leading-[1.72] text-[#3B516B]">
              {t.about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 pt-6 border-t border-[#D3DFEC] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[14px] font-semibold text-[#0D1F35]">
                  {t.about.locationLabel}
                </p>
                <p
                  dir="ltr"
                  className="mt-1 text-[13.5px] leading-[1.55] text-[#3B516B] text-start"
                >
                  {CLINIC_INFO.address}
                </p>
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#0D1F35]">
                  {t.about.openingLabel}
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[#3B516B] tabular-nums">
                  {t.clinic.openingNote}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-[#59708A]">
                  {t.about.openingExtra}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
