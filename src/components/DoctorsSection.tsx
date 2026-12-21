import { useState } from 'react';
import { CalendarDays, UserRound } from 'lucide-react';
import { DOCTORS, type DoctorProfile } from '../data/clinic';
import type { AppointmentPreset } from './AppointmentSection';

interface DoctorsSectionProps {
  onBookDoctor: (preset: AppointmentPreset) => void;
}

function DoctorPortrait({ doctor }: { doctor: DoctorProfile }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (doctor.photoUrl && !imgFailed) {
    return (
      <img
        src={doctor.photoUrl}
        alt={doctor.photoAlt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#E6F4F7] px-6 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#BFE0E8] bg-white shadow-xs">
        <span className="font-display text-[26px] font-semibold tracking-tight text-[#0B7E96]">
          {doctor.initials}
        </span>
      </div>
      <div className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5B7A86]">
        <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Fotoğraf alanı</span>
      </div>
    </div>
  );
}

export function DoctorsSection({ onBookDoctor }: DoctorsSectionProps) {
  return (
    <section
      id="doktorlarimiz"
      aria-labelledby="doctors-heading"
      className="bg-[#F0F8FA] border-y border-[#CFE6EC] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0B7E96]">
            Doktorlarımız
          </p>
          <h2
            id="doctors-heading"
            className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0B2A35]"
          >
            Sağlığınız İçin Yanınızdayız
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3A5965]">
            Sizi dinleyen ve tedavi sürecinin her adımını açık biçimde
            paylaşan hekim kadromuzla hizmet veriyoruz.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOCTORS.map((doctor) => (
            <article
              key={doctor.id}
              className="overflow-hidden rounded-2xl border border-[#CFE6EC] bg-white grid grid-cols-1 sm:grid-cols-12 shadow-xs"
            >
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:min-h-[250px] border-b sm:border-b-0 sm:border-r border-[#CFE6EC]">
                <DoctorPortrait doctor={doctor} />
              </div>

              <div className="sm:col-span-7 flex flex-col justify-center p-6 sm:p-7">
                <span className="text-[13px] font-semibold text-[#0B7E96]">
                  {doctor.title}
                </span>
                <h3 className="mt-1 text-[22px] font-bold tracking-[-0.01em] text-[#0B2A35]">
                  {doctor.name}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#3A5965]">
                  {doctor.note}
                </p>
                <button
                  type="button"
                  onClick={() => onBookDoctor({ doctor: doctor.name })}
                  className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#BFE0E8] bg-[#F3FAFC] px-4 py-2 text-[13.5px] font-semibold text-[#0B7E96] hover:bg-[#0B7E96] hover:border-[#0B7E96] hover:text-white transition-colors self-start cursor-pointer"
                >
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <span>Randevu Talebi Oluştur</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[13px] text-[#5B7A86]">
          Gerçek hekim fotoğrafları eklendiğinde kart görselleri doğrudan
          güncellenebilir şekilde hazırlanmıştır.
        </p>
      </div>
    </section>
  );
}
