import { useState } from 'react';
import { CalendarDays, UserRound } from 'lucide-react';
import { DOCTORS, type DoctorProfile } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppointmentPreset } from './AppointmentSection';

interface DoctorsSectionProps {
  onBookDoctor: (preset: AppointmentPreset) => void;
}

function DoctorPortrait({
  doctor,
  alt,
  photoAreaLabel,
}: {
  doctor: DoctorProfile;
  alt: string;
  photoAreaLabel: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (doctor.photoUrl && !imgFailed) {
    return (
      <img
        src={doctor.photoUrl}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#EBF2F9] px-6 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#B5CAE2] bg-white shadow-xs">
        <span className="font-display text-[26px] font-semibold tracking-tight text-[#104E8B]">
          {doctor.initials}
        </span>
      </div>
      <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#59708A]">
        <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{photoAreaLabel}</span>
      </div>
    </div>
  );
}

export function DoctorsSection({ onBookDoctor }: DoctorsSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="doktorlarimiz"
      aria-labelledby="doctors-heading"
      className="bg-[#F2F6FB] border-y border-[#C6D6E8] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-start">
          <p className="text-[13px] font-semibold text-[#104E8B]">
            {t.doctors.eyebrow}
          </p>
          <h2
            id="doctors-heading"
            className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0D1F35]"
          >
            {t.doctors.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3B516B]">
            {t.doctors.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOCTORS.map((doctor) => {
            const copy = t.doctors.items[doctor.id];
            return (
              <article
                key={doctor.id}
                className="overflow-hidden rounded-2xl border border-[#C6D6E8] bg-white grid grid-cols-1 sm:grid-cols-12 shadow-xs text-start"
              >
                <div className="sm:col-span-5 aspect-[4/4.4] sm:aspect-auto sm:min-h-[290px] bg-[#EBF2F9] border-b sm:border-b-0 sm:border-e border-[#C6D6E8]">
                  <DoctorPortrait
                    doctor={doctor}
                    alt={copy.photoAlt}
                    photoAreaLabel={t.doctors.photoArea}
                  />
                </div>

                <div className="sm:col-span-7 flex flex-col justify-center p-6 sm:p-7">
                  <span className="text-[13px] font-semibold text-[#104E8B]">
                    {copy.title}
                  </span>
                  <h3
                    dir="ltr"
                    className="mt-1 text-[22px] font-bold tracking-[-0.01em] text-[#0D1F35] text-start"
                  >
                    {doctor.name}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#3B516B]">
                    {copy.note}
                  </p>
                  <button
                    type="button"
                    onClick={() => onBookDoctor({ doctorId: doctor.id })}
                    className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#B5CAE2] bg-[#F5F8FC] px-4 py-2 text-[13.5px] font-semibold text-[#104E8B] hover:bg-[#104E8B] hover:border-[#104E8B] hover:text-white transition-colors self-start cursor-pointer"
                  >
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    <span>{t.doctors.bookCta}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
