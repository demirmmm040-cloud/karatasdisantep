import { useState, type FormEvent } from 'react';
import { ArrowRight, CalendarDays, Clock, MapPin, Phone } from 'lucide-react';
import {
  APPOINTMENT_REASONS,
  CLINIC_IMAGES,
  CLINIC_INFO,
  DOCTORS,
} from '../data/clinic';
import type { AppointmentPreset } from './AppointmentSection';

interface HeroProps {
  onQuickBook: (preset: AppointmentPreset) => void;
}

export function Hero({ onQuickBook }: HeroProps) {
  const [imageError, setImageError] = useState(false);
  const [quickReason, setQuickReason] = useState<string>(APPOINTMENT_REASONS[0]);
  const [quickDoctor, setQuickDoctor] = useState<string>(
    'Fark Etmez (İlk Uygun Hekim)',
  );

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    onQuickBook({ reason: quickReason, doctor: quickDoctor });
  };

  return (
    <section
      id="ana-sayfa"
      className="relative bg-gradient-to-br from-[#E2F3F7] via-[#F0F9FB] to-white border-b border-[#CBE5EC]"
    >
      <div className="brand-accent-bar h-[3px] w-full" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[13.5px] font-semibold text-[#0B7E96] mb-4">
              {CLINIC_INFO.name}
              <span className="mx-2 text-[#88C7D4]" aria-hidden="true">
                ·
              </span>
              {CLINIC_INFO.district}, {CLINIC_INFO.city}
            </p>

            <h1 className="text-[clamp(2.35rem,4.3vw,3.75rem)] font-semibold leading-[1.12] tracking-[-0.015em] text-[#0B2A35] max-w-[15ch]">
              Gülüşünüz İçin Güven Veren Bir Dokunuş.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.68] text-[#3A5965] max-w-[52ch]">
              Özel Karataş Ağız ve Diş Polikliniği&apos;nde ağız ve diş
              sağlığınız için sizi dinleyen, bilgilendiren ve ihtiyaçlarınıza
              önem veren bir yaklaşımla yanınızdayız.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="#randevu"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#0B7E96] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#075C6E] transition-colors whitespace-nowrap shadow-xs"
              >
                <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Randevu Al</span>
              </a>
              <a
                href="#tedavilerimiz"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#BFE0E8] bg-white px-6 py-3 text-[15px] font-semibold text-[#0B2A35] hover:border-[#0B7E96] hover:text-[#0B7E96] transition-colors whitespace-nowrap"
              >
                Tedavilerimizi Keşfedin
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] w-full overflow-hidden rounded-2xl bg-white border border-[#C6E2E9] shadow-sm">
              {!imageError ? (
                <img
                  src={CLINIC_IMAGES.hero}
                  alt="Doğal ışık alan modern ve ferah diş polikliniği muayene odası"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#EAF6F9] p-8 text-center">
                  <span className="text-lg font-semibold text-[#0B2A35]">
                    {CLINIC_INFO.name}
                  </span>
                  <span className="mt-1 text-sm text-[#3A5965]">
                    {CLINIC_INFO.address}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Direct Quick-Appointment Bar */}
        <form
          onSubmit={handleQuickSubmit}
          aria-label="Hızlı randevu yönlendirme"
          className="mt-9 rounded-2xl border border-[#C6E2E9] bg-white p-4 sm:p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end"
        >
          <div className="md:col-span-5">
            <label
              htmlFor="hero-reason"
              className="block text-[12px] font-semibold text-[#3A5965] mb-1.5"
            >
              Hızlı Randevu · Tedavi veya Muayene Konusu
            </label>
            <select
              id="hero-reason"
              value={quickReason}
              onChange={(e) => setQuickReason(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[#C6E2E9] bg-[#F3FAFC] px-3 text-[14px] font-medium text-[#0B2A35]"
            >
              {APPOINTMENT_REASONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="hero-doctor"
              className="block text-[12px] font-semibold text-[#3A5965] mb-1.5"
            >
              Hekim Tercihi
            </label>
            <select
              id="hero-doctor"
              value={quickDoctor}
              onChange={(e) => setQuickDoctor(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[#C6E2E9] bg-[#F3FAFC] px-3 text-[14px] font-medium text-[#0B2A35]"
            >
              <option value="Fark Etmez (İlk Uygun Hekim)">
                Fark Etmez (İlk Uygun Hekim)
              </option>
              {DOCTORS.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#075C6E] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#054755] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Tarih &amp; Saat Seç</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </form>

        {/* Quiet Quick Contact Strip */}
        <div className="mt-7 pt-5 border-t border-[#CBE5EC] grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-[#0B7E96]" aria-hidden="true" />
            <a
              href={CLINIC_INFO.phones[0].href}
              className="text-[14.5px] font-semibold text-[#0B2A35] hover:text-[#0B7E96] transition-colors tabular-nums"
            >
              {CLINIC_INFO.phones[0].label}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 shrink-0 text-[#0B7E96]" aria-hidden="true" />
            <span className="text-[14.5px] font-semibold text-[#0B2A35] tabular-nums">
              {CLINIC_INFO.openingNote}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#0B7E96]" aria-hidden="true" />
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14.5px] font-semibold text-[#0B2A35] hover:text-[#0B7E96] transition-colors"
            >
              Şahintepe, Şahinbey / Gaziantep
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
