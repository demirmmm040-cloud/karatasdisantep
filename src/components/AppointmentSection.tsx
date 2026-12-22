import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  CalendarCheck,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Download,
  Info,
  MessageCircle,
  Phone,
  Stethoscope,
  Trash2,
  UserRound,
} from 'lucide-react';
import {
  APPOINTMENT_REASON_IDS,
  APPOINTMENT_TIME_SLOTS,
  CLINIC_INFO,
  DOCTORS,
} from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppointmentReasonId, TranslationDict } from '../i18n/types';

export interface AppointmentPreset {
  reasonId?: AppointmentReasonId;
  doctorId?: string;
  date?: string;
}

interface SavedAppointmentRequest {
  id: string;
  reasonId?: AppointmentReasonId;
  reason: string;
  doctorId?: string;
  doctor: string;
  date: string;
  time: string;
  visitType: 'first' | 'followup';
  name: string;
  phone: string;
  notes: string;
  createdAt: string;
}

interface AppointmentSectionProps {
  preset?: AppointmentPreset | null;
}

const STORAGE_KEY = 'karatas_dental_appointment_requests_v1';

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return formatIsoDate(d);
}

function formatLocalizedDate(isoDate: string, dateLocale: string): string {
  if (!isoDate) return '-';
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString(dateLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
  });
}

function formatCompactDay(
  date: Date,
  dateLocale: string,
): { iso: string; dayLabel: string; numLabel: string } {
  return {
    iso: formatIsoDate(date),
    dayLabel: date.toLocaleDateString(dateLocale, { weekday: 'short' }),
    numLabel: date.toLocaleDateString(dateLocale, {
      day: 'numeric',
      month: 'short',
    }),
  };
}

function resolveReasonLabel(
  req: SavedAppointmentRequest,
  t: TranslationDict,
): string {
  if (req.reasonId && t.appointment.reasons[req.reasonId]) {
    return t.appointment.reasons[req.reasonId];
  }
  return req.reason;
}

function buildAppointmentMessage(
  req: SavedAppointmentRequest,
  t: TranslationDict,
): string {
  const m = t.appointment.whatsappMessage;
  const reasonLabel = resolveReasonLabel(req, t);
  const visitLabel =
    req.visitType === 'first'
      ? t.appointment.visitFirst
      : t.appointment.visitFollowup;
  const lines = [
    m.greeting,
    m.intro,
    `• ${m.code}: ${req.id}`,
    `• ${m.reason}: ${reasonLabel}`,
    `• ${m.doctor}: ${req.doctor}`,
    `• ${m.date}: ${formatLocalizedDate(req.date, t.dateLocale)}`,
    `• ${m.time}: ${req.time} (${m.timeConfirmNote})`,
    `• ${m.visitType}: ${visitLabel}`,
    `• ${m.name}: ${req.name}`,
    `• ${m.phone}: ${req.phone}`,
  ];
  if (req.notes.trim()) {
    lines.push(`• ${m.note}: ${req.notes.trim()}`);
  }
  return lines.join('\n');
}

function downloadIcsReminder(
  req: SavedAppointmentRequest,
  t: TranslationDict,
) {
  const [y, m, d] = req.date.split('-').map(Number);
  const [hh, mm] = req.time.split(':').map(Number);
  const pad = (n: number) => String(n).padStart(2, '0');
  const start = `${y}${pad(m)}${pad(d)}T${pad(hh)}${pad(mm)}00`;
  const endDate = new Date(y, m - 1, d, hh, mm + 30);
  const end = `${endDate.getFullYear()}${pad(endDate.getMonth() + 1)}${pad(
    endDate.getDate(),
  )}T${pad(endDate.getHours())}${pad(endDate.getMinutes())}00`;

  const reasonLabel = resolveReasonLabel(req, t);
  const icsT = t.appointment.ics;

  const description = [
    `${icsT.code}: ${req.id}`,
    `${icsT.reason}: ${reasonLabel}`,
    `${icsT.doctor}: ${req.doctor}`,
    icsT.pendingNote,
    `${icsT.phone}: ${CLINIC_INFO.phones[0].label}`,
  ].join('\\n');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//Ozel Karatas Dis//Appointment//${t.locale.toUpperCase()}`,
    'BEGIN:VEVENT',
    `UID:${req.id}@karatasdental`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${icsT.summaryPrefix} - ${reasonLabel}`,
    `LOCATION:${CLINIC_INFO.address}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `karatas-randevu-talebi-${req.id.toLowerCase()}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function AppointmentSection({ preset }: AppointmentSectionProps) {
  const { t } = useLanguage();
  const minDate = useMemo(() => formatIsoDate(new Date()), []);
  const quickDates = useMemo(() => {
    const items: { iso: string; dayLabel: string; numLabel: string }[] = [];
    for (let i = 0; i < 5; i += 1) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      items.push(formatCompactDay(d, t.dateLocale));
    }
    return items;
  }, [t.dateLocale]);

  const [reasonId, setReasonId] = useState<AppointmentReasonId>('general');
  const [doctorId, setDoctorId] = useState<string>('');
  const [date, setDate] = useState<string>(getDefaultDate);
  const [time, setTime] = useState<string>('10:00');
  const [visitType, setVisitType] = useState<'first' | 'followup'>('first');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<{
    doctor?: boolean;
    name?: boolean;
    phone?: boolean;
    date?: boolean;
  }>({});
  const [activeReceipt, setActiveReceipt] =
    useState<SavedAppointmentRequest | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedRequests, setSavedRequests] = useState<SavedAppointmentRequest[]>(
    [],
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedRequests(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!preset) return;
    if (preset.reasonId) setReasonId(preset.reasonId);
    if (preset.doctorId) setDoctorId(preset.doctorId);
    if (preset.date) setDate(preset.date);
    setErrors((p) => (preset.doctorId ? { ...p, doctor: undefined } : p));
    setActiveReceipt(null);
  }, [preset]);

  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId);

  const persistRequests = (items: SavedAppointmentRequest[]) => {
    setSavedRequests(items);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: {
      doctor?: boolean;
      name?: boolean;
      phone?: boolean;
      date?: boolean;
    } = {};
    if (!doctorId || !selectedDoctor) {
      nextErrors.doctor = true;
    }
    if (name.trim().length < 2) {
      nextErrors.name = true;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = true;
    }
    if (!date) {
      nextErrors.date = true;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.doctor) {
        document
          .getElementById('appt-doctor-step')
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const code = `KR-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const newRequest: SavedAppointmentRequest = {
      id: code,
      reasonId,
      reason: t.appointment.reasons[reasonId],
      doctorId,
      doctor: selectedDoctor!.name,
      date,
      time,
      visitType,
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    persistRequests([newRequest, ...savedRequests].slice(0, 6));
    setActiveReceipt(newRequest);
  };

  const handleCopy = async (req: SavedAppointmentRequest) => {
    try {
      await navigator.clipboard.writeText(buildAppointmentMessage(req, t));
      setCopiedId(req.id);
      window.setTimeout(() => setCopiedId(null), 2500);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDeleteSaved = (id: string) => {
    const filtered = savedRequests.filter((item) => item.id !== id);
    persistRequests(filtered);
    if (activeReceipt?.id === id) setActiveReceipt(null);
  };

  return (
    <section
      id="randevu"
      aria-labelledby="appointment-heading"
      className="bg-[#EBF2F9] border-b border-[#C9D8EA] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-start">
          <p className="text-[13px] font-semibold text-[#104E8B]">
            {t.appointment.eyebrow}
          </p>
          <h2
            id="appointment-heading"
            className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0D1F35]"
          >
            {t.appointment.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3B516B]">
            {t.appointment.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 rounded-2xl border border-[#C6D6E8] bg-white p-6 sm:p-8 space-y-8 shadow-xs text-start"
          >
            {/* Step 1 */}
            <div>
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#104E8B] text-[13px] font-bold text-white shrink-0">
                  1
                </span>
                <h3 className="text-[16.5px] font-bold text-[#0D1F35] flex items-center gap-2">
                  <Stethoscope
                    className="h-4 w-4 text-[#104E8B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.appointment.step1Title}</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {APPOINTMENT_REASON_IDS.map((id) => {
                  const active = reasonId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setReasonId(id);
                        setActiveReceipt(null);
                      }}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-start text-[13.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#104E8B] bg-[#EBF2F9] text-[#0B3B6B] font-semibold'
                          : 'border-[#C6D6E8] bg-[#F7FAFD] text-[#3B516B] hover:border-[#104E8B]/55 hover:bg-white'
                      }`}
                    >
                      {t.appointment.reasons[id]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div
              id="appt-doctor-step"
              className="pt-6 border-t border-[#EBF2F9]"
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#104E8B] text-[13px] font-bold text-white shrink-0">
                    2
                  </span>
                  <h3 className="text-[16.5px] font-bold text-[#0D1F35] flex items-center gap-2">
                    <UserRound
                      className="h-4 w-4 text-[#104E8B] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{t.appointment.step2Title}</span>
                  </h3>
                </div>
                <span className="text-[12.5px] font-semibold text-[#104E8B]">
                  {t.appointment.required}
                </span>
              </div>
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                role="group"
                aria-label={t.a11y.doctorSelection}
              >
                {DOCTORS.map((d) => {
                  const active = doctorId === d.id;
                  const localizedDoc = t.doctors.items[d.id];
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setDoctorId(d.id);
                        setErrors((p) => ({ ...p, doctor: undefined }));
                        setActiveReceipt(null);
                      }}
                      aria-pressed={active}
                      className={`min-h-[62px] rounded-xl border px-4 py-3 text-start transition-colors cursor-pointer ${
                        active
                          ? 'border-[#104E8B] bg-[#EBF2F9] text-[#0B3B6B]'
                          : errors.doctor
                            ? 'border-[#0B3B6B] bg-[#F5F8FC] text-[#0D1F35] hover:border-[#104E8B]'
                            : 'border-[#C6D6E8] bg-[#F7FAFD] text-[#0D1F35] hover:border-[#104E8B]/55 hover:bg-white'
                      }`}
                    >
                      <span
                        dir="ltr"
                        className="block text-[15px] font-semibold leading-snug text-start"
                      >
                        {d.name}
                      </span>
                      <span className="mt-0.5 block text-[12.5px] text-[#59708A]">
                        {localizedDoc.title}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.doctor && (
                <p className="mt-2 text-[13px] font-semibold text-[#0B3B6B]">
                  {t.appointment.errors.doctor}
                </p>
              )}
            </div>

            {/* Step 3 */}
            <div className="pt-6 border-t border-[#EBF2F9]">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#104E8B] text-[13px] font-bold text-white shrink-0">
                  3
                </span>
                <h3 className="text-[16.5px] font-bold text-[#0D1F35] flex items-center gap-2">
                  <CalendarDays
                    className="h-4 w-4 text-[#104E8B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.appointment.step3Title}</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-7">
                  <p className="text-[12.5px] font-medium text-[#59708A] mb-2">
                    {t.appointment.quickDateLabel}
                  </p>
                  <div className="grid grid-cols-5 gap-1.5">
                    {quickDates.map((qd) => {
                      const active = date === qd.iso;
                      return (
                        <button
                          key={qd.iso}
                          type="button"
                          onClick={() => {
                            setDate(qd.iso);
                            setErrors((p) => ({ ...p, date: undefined }));
                            setActiveReceipt(null);
                          }}
                          aria-pressed={active}
                          className={`rounded-lg border py-2 px-1 text-center transition-colors cursor-pointer ${
                            active
                              ? 'border-[#104E8B] bg-[#104E8B] text-white font-semibold'
                              : 'border-[#C6D6E8] bg-[#F7FAFD] text-[#3B516B] hover:border-[#104E8B]/60'
                          }`}
                        >
                          <span className="block text-[11px] opacity-85 truncate">
                            {qd.dayLabel}
                          </span>
                          <span className="block text-[12px] mt-0.5 tabular-nums truncate">
                            {qd.numLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <label
                    htmlFor="appt-date"
                    className="block text-[12.5px] font-medium text-[#59708A] mb-2"
                  >
                    {t.appointment.calendarLabel}
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    dir="ltr"
                    min={minDate}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setErrors((p) => ({ ...p, date: undefined }));
                      setActiveReceipt(null);
                    }}
                    className="w-full min-h-[48px] rounded-lg border border-[#B5CAE2] bg-white px-3.5 text-[14.5px] font-medium text-[#0D1F35] tabular-nums"
                  />
                  {errors.date && (
                    <p className="mt-1 text-[12.5px] text-[#0B3B6B] font-semibold">
                      {t.appointment.errors.date}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[12.5px] font-medium text-[#59708A] mb-2 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.appointment.timeSlotLabel}</span>
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {APPOINTMENT_TIME_SLOTS.map((slot) => {
                    const active = time === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        dir="ltr"
                        onClick={() => {
                          setTime(slot);
                          setActiveReceipt(null);
                        }}
                        aria-pressed={active}
                        className={`min-h-[40px] rounded-lg border text-[13.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'border-[#104E8B] bg-[#104E8B] text-white font-semibold'
                            : 'border-[#C6D6E8] bg-white text-[#3B516B] hover:border-[#104E8B]/60'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-[12.5px] text-[#59708A]">
                  {t.appointment.timeNote}
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="pt-6 border-t border-[#EBF2F9]">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#104E8B] text-[13px] font-bold text-white shrink-0">
                  4
                </span>
                <h3 className="text-[16.5px] font-bold text-[#0D1F35]">
                  {t.appointment.step4Title}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="block text-[13.5px] font-semibold text-[#0D1F35] mb-1.5"
                  >
                    {t.appointment.nameLabel}
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder={t.appointment.namePlaceholder}
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 text-[15px] text-[#0D1F35] placeholder:text-[#7A90A8] ${
                      errors.name
                        ? 'border-[#0B3B6B] bg-[#F5F8FC]'
                        : 'border-[#B5CAE2]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-[12.5px] font-semibold text-[#0B3B6B]">
                      {t.appointment.errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-phone"
                    className="block text-[13.5px] font-semibold text-[#0D1F35] mb-1.5"
                  >
                    {t.appointment.phoneLabel}
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="05XX XXX XX XX"
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 text-[15px] text-[#0D1F35] placeholder:text-[#7A90A8] tabular-nums text-start rtl:text-end ${
                      errors.phone
                        ? 'border-[#0B3B6B] bg-[#F5F8FC]'
                        : 'border-[#B5CAE2]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[12.5px] font-semibold text-[#0B3B6B]">
                      {t.appointment.errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[13.5px] font-semibold text-[#0D1F35] mb-2">
                  {t.appointment.visitTypeLabel}
                </p>
                <div className="inline-flex rounded-lg bg-[#EBF2F9] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setVisitType('first')}
                    className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      visitType === 'first'
                        ? 'bg-white text-[#0B3B6B] shadow-xs'
                        : 'text-[#3B516B] hover:text-[#0D1F35]'
                    }`}
                  >
                    {t.appointment.visitFirst}
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitType('followup')}
                    className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      visitType === 'followup'
                        ? 'bg-white text-[#0B3B6B] shadow-xs'
                        : 'text-[#3B516B] hover:text-[#0D1F35]'
                    }`}
                  >
                    {t.appointment.visitFollowup}
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="appt-notes"
                  className="block text-[13.5px] font-semibold text-[#0D1F35] mb-1.5"
                >
                  {t.appointment.notesLabel}{' '}
                  <span className="font-normal text-[#59708A]">
                    {t.appointment.optional}
                  </span>
                </label>
                <textarea
                  id="appt-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.appointment.notesPlaceholder}
                  className="w-full rounded-lg border border-[#B5CAE2] px-3.5 py-2.5 text-[14.5px] text-[#0D1F35] placeholder:text-[#7A90A8] resize-y"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#104E8B] px-7 py-3 text-[15px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors cursor-pointer"
              >
                <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.appointment.submitCta}</span>
              </button>
            </div>
          </form>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24 text-start">
            {activeReceipt ? (
              <div className="rounded-2xl border-2 border-[#104E8B] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2.5 text-[#104E8B]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EBF2F9] shrink-0">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold">
                      {t.appointment.receipt.badge}
                    </p>
                    <p className="text-[15px] font-bold text-[#0D1F35] tabular-nums">
                      {t.appointment.receipt.codePrefix}:{' '}
                      <span dir="ltr">{activeReceipt.id}</span>
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-2.5 border-y border-[#EBF2F9] py-4 text-[13.5px]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#59708A]">
                      {t.appointment.receipt.treatment}
                    </dt>
                    <dd className="font-semibold text-[#0D1F35] text-end">
                      {resolveReasonLabel(activeReceipt, t)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#59708A]">
                      {t.appointment.receipt.doctor}
                    </dt>
                    <dd
                      dir="ltr"
                      className="font-semibold text-[#0D1F35] text-end"
                    >
                      {activeReceipt.doctor}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#59708A]">
                      {t.appointment.receipt.date}
                    </dt>
                    <dd className="font-semibold text-[#0D1F35] text-end">
                      {formatLocalizedDate(activeReceipt.date, t.dateLocale)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#59708A]">
                      {t.appointment.receipt.time}
                    </dt>
                    <dd
                      dir="ltr"
                      className="font-semibold text-[#0D1F35] tabular-nums"
                    >
                      {activeReceipt.time}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#59708A]">
                      {t.appointment.receipt.patient}
                    </dt>
                    <dd className="font-semibold text-[#0D1F35] text-end">
                      {activeReceipt.name}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 space-y-2.5">
                  <a
                    href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
                      buildAppointmentMessage(activeReceipt, t),
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#104E8B] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.appointment.receipt.whatsappCta}</span>
                  </a>

                  <a
                    href={CLINIC_INFO.phones[0].href}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B3B6B] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#082d52] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.appointment.receipt.callPrefix}:{' '}
                      <span dir="ltr">{CLINIC_INFO.phones[0].label}</span>
                    </span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => downloadIcsReminder(activeReceipt, t)}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#C6D6E8] bg-white px-3 py-2 text-[12.5px] font-semibold text-[#0D1F35] hover:bg-[#F2F6FB] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.appointment.receipt.addToCalendar}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(activeReceipt)}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#C6D6E8] bg-white px-3 py-2 text-[12.5px] font-semibold text-[#0D1F35] hover:bg-[#F2F6FB] cursor-pointer"
                    >
                      {copiedId === activeReceipt.id ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#104E8B]"
                            aria-hidden="true"
                          />
                          <span className="text-[#104E8B]">
                            {t.appointment.receipt.copied}
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.appointment.receipt.copy}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <p className="mt-4 text-[12px] leading-[1.55] text-[#59708A]">
                  {t.appointment.receipt.note}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#C6D6E8] bg-white p-6">
                <h3 className="text-[17px] font-bold text-[#0D1F35]">
                  {t.appointment.summary.heading}
                </h3>
                <dl className="mt-4 space-y-3 text-[14px]">
                  <div className="pb-2.5 border-b border-[#EDF3FA]">
                    <dt className="text-[12px] text-[#59708A]">
                      {t.appointment.summary.reason}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0D1F35]">
                      {t.appointment.reasons[reasonId]}
                    </dd>
                  </div>
                  <div className="pb-2.5 border-b border-[#EDF3FA]">
                    <dt className="text-[12px] text-[#59708A]">
                      {t.appointment.summary.doctor}
                    </dt>
                    <dd
                      dir={selectedDoctor ? 'ltr' : undefined}
                      className={`mt-0.5 font-semibold text-start ${
                        selectedDoctor ? 'text-[#0D1F35]' : 'text-[#59708A]'
                      }`}
                    >
                      {selectedDoctor
                        ? selectedDoctor.name
                        : t.appointment.summary.doctorUnselected}
                    </dd>
                  </div>
                  <div className="pb-2.5 border-b border-[#EDF3FA]">
                    <dt className="text-[12px] text-[#59708A]">
                      {t.appointment.summary.dateTime}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0D1F35] tabular-nums">
                      {formatLocalizedDate(date, t.dateLocale)} ·{' '}
                      <span dir="ltr">{time}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#59708A]">
                      {t.appointment.summary.visitType}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0D1F35]">
                      {visitType === 'first'
                        ? t.appointment.visitFirst
                        : t.appointment.visitFollowup}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#EDF3FA] p-3.5 text-[12.5px] leading-[1.55] text-[#3B516B]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#104E8B]"
                    aria-hidden="true"
                  />
                  <span>{t.appointment.summary.infoNote}</span>
                </div>
              </div>
            )}

            {savedRequests.length > 0 && (
              <div className="rounded-2xl border border-[#C6D6E8] bg-white p-5">
                <h4 className="text-[14px] font-bold text-[#0D1F35]">
                  {t.appointment.saved.heading}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {savedRequests.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-[#D6E2EE] bg-[#F5F8FC] p-3 text-[12.5px]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#0D1F35]">
                            {resolveReasonLabel(item, t)}
                          </p>
                          <p
                            dir="ltr"
                            className="mt-0.5 text-[#59708A] tabular-nums text-start"
                          >
                            {item.id} · {item.date} · {item.time}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSaved(item.id)}
                          aria-label={`${item.id} ${t.a11y.deleteRequestPrefix}`}
                          className="p-1 text-[#59708A] hover:text-[#0B3B6B] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <a
                          href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
                            buildAppointmentMessage(item, t),
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#104E8B] hover:underline"
                        >
                          {t.appointment.saved.whatsapp}
                        </a>
                        <button
                          type="button"
                          onClick={() => downloadIcsReminder(item, t)}
                          className="font-semibold text-[#0B3B6B] hover:underline cursor-pointer"
                        >
                          {t.appointment.saved.addToCalendar}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
