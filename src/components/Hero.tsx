import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Instagram,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  APPOINTMENT_REASON_IDS,
  CLINIC_IMAGES,
  CLINIC_INFO,
  DOCTORS,
} from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppointmentReasonId } from '../i18n/types';
import type { AppointmentPreset } from './AppointmentSection';

interface HeroProps {
  onQuickBook: (preset: AppointmentPreset) => void;
}

export function Hero({ onQuickBook }: HeroProps) {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const [quickReasonId, setQuickReasonId] =
    useState<AppointmentReasonId>('general');
  const [quickDoctorId, setQuickDoctorId] = useState<string>('');
  const [doctorError, setDoctorError] = useState<boolean>(false);

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!quickDoctorId) {
      setDoctorError(true);
      return;
    }
    setDoctorError(false);
    onQuickBook({ reasonId: quickReasonId, doctorId: quickDoctorId });
  };

  return (
    <section
      id="ana-sayfa"
      className="relative overflow-hidden bg-[#0B2545] text-white"
    >
      <div
        className="brand-accent-bar relative z-20 h-[3px] w-full"
        aria-hidden="true"
      />

      {/* Full-bleed background cover photograph */}
      {!imageError && (
        <img
          src={CLINIC_IMAGES.hero}
          alt={t.a11y.heroImageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Deep dental navy blue contrast scrim keeping text sharply legible in both LTR & RTL */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r rtl:bg-gradient-to-l from-[#071A31]/92 via-[#0B2545]/78 to-[#0B2545]/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#071A31]/90 via-transparent to-[#071A31]/35"
        aria-hidden="true"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-12 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-16">
        <div className="max-w-2xl text-start">
          <p className="text-[13.5px] sm:text-[14px] font-semibold text-[#7EB6EC] mb-4 drop-shadow-xs">
            <span dir="ltr">{CLINIC_INFO.name}</span>
            <span className="mx-2 text-[#5B9AD6]/70" aria-hidden="true">
              ·
            </span>
            <span>{t.clinic.locationShort}</span>
          </p>

          <h1 className="text-[clamp(2.25rem,4.6vw,4rem)] font-semibold leading-[1.16] tracking-[-0.015em] text-white max-w-[16ch] drop-shadow-sm">
            {t.hero.headline}
          </h1>

          <p className="mt-5 text-[16px] sm:text-[17.5px] leading-[1.7] text-[#EBF2F9] max-w-[54ch]">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href="#randevu"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#104E8B] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#1560A8] transition-colors whitespace-nowrap shadow-md"
            >
              <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.primaryCta}</span>
            </a>
            <a
              href="#tedavilerimiz"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/55 bg-white/12 px-6 py-3 text-[15px] font-semibold text-white backdrop-blur-xs hover:bg-white hover:text-[#0B2545] transition-colors whitespace-nowrap"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>

        {/* Direct Quick-Appointment Bar over cover */}
        <form
          onSubmit={handleQuickSubmit}
          aria-label={t.a11y.quickAppointmentForm}
          className="mt-10 sm:mt-12 rounded-2xl border border-white/25 bg-white/97 p-4 sm:p-5 shadow-xl backdrop-blur-sm grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end"
        >
          <div className="md:col-span-5 text-start">
            <label
              htmlFor="hero-reason"
              className="block text-[12px] font-semibold text-[#3B516B] mb-1.5"
            >
              {t.hero.quickReasonLabel}
            </label>
            <select
              id="hero-reason"
              value={quickReasonId}
              onChange={(e) =>
                setQuickReasonId(e.target.value as AppointmentReasonId)
              }
              className="w-full min-h-[44px] rounded-lg border border-[#C6D6E8] bg-[#F5F8FC] px-3 text-[14px] font-medium text-[#0D1F35]"
            >
              {APPOINTMENT_REASON_IDS.map((reasonId) => (
                <option key={reasonId} value={reasonId}>
                  {t.appointment.reasons[reasonId]}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 text-start">
            <label
              htmlFor="hero-doctor"
              className="block text-[12px] font-semibold text-[#3B516B] mb-1.5"
            >
              {t.hero.quickDoctorLabel}{' '}
              <span className="text-[#104E8B]">{t.hero.requiredBadge}</span>
            </label>
            <select
              id="hero-doctor"
              required
              value={quickDoctorId}
              onChange={(e) => {
                setQuickDoctorId(e.target.value);
                if (doctorError) setDoctorError(false);
              }}
              aria-invalid={doctorError}
              className={`w-full min-h-[44px] rounded-lg border bg-[#F5F8FC] px-3 text-[14px] font-medium text-[#0D1F35] ${
                doctorError ? 'border-[#0B3B6B]' : 'border-[#C6D6E8]'
              }`}
            >
              <option value="">{t.hero.selectDoctorPlaceholder}</option>
              {DOCTORS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            {doctorError && (
              <p className="mt-1 text-[12px] font-semibold text-[#0B3B6B]">
                {t.hero.doctorRequiredError}
              </p>
            )}
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B3B6B] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#082d52] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{t.hero.quickSubmit}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>
          </div>
        </form>

        {/* Quiet Quick Contact Strip */}
        <div className="mt-7 pt-5 border-t border-white/22 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-2.5">
            <Phone
              className="h-4 w-4 shrink-0 text-[#7EB6EC]"
              aria-hidden="true"
            />
            <a
              href={CLINIC_INFO.phones[0].href}
              dir="ltr"
              className="text-[14.5px] font-semibold text-white hover:text-[#7EB6EC] transition-colors tabular-nums"
            >
              {CLINIC_INFO.phones[0].label}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <Clock
              className="h-4 w-4 shrink-0 text-[#7EB6EC]"
              aria-hidden="true"
            />
            <span className="text-[14.5px] font-semibold text-white tabular-nums">
              {t.clinic.openingNote}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <MapPin
              className="h-4 w-4 shrink-0 text-[#7EB6EC]"
              aria-hidden="true"
            />
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14.5px] font-semibold text-white hover:text-[#7EB6EC] transition-colors"
            >
              {t.clinic.locationShort}
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <Instagram
              className="h-4 w-4 shrink-0 text-[#7EB6EC]"
              aria-hidden="true"
            />
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="text-[14.5px] font-semibold text-white hover:text-[#7EB6EC] transition-colors"
            >
              {CLINIC_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
