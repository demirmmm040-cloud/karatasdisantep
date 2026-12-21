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
  APPOINTMENT_REASONS,
  APPOINTMENT_TIME_SLOTS,
  CLINIC_INFO,
  DOCTORS,
} from '../data/clinic';

export interface AppointmentPreset {
  reason?: string;
  doctor?: string;
  date?: string;
}

interface SavedAppointmentRequest {
  id: string;
  reason: string;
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

function formatTurkishDate(isoDate: string): string {
  if (!isoDate) return '-';
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    weekday: 'long',
  });
}

function formatCompactDay(
  date: Date,
): { iso: string; dayLabel: string; numLabel: string } {
  return {
    iso: formatIsoDate(date),
    dayLabel: date.toLocaleDateString('tr-TR', { weekday: 'short' }),
    numLabel: date.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'short',
    }),
  };
}

function buildAppointmentMessage(req: SavedAppointmentRequest): string {
  const lines = [
    `Merhaba, Özel Karataş Ağız ve Diş Polikliniği.`,
    `Randevu talebi paylaşmak istiyorum:`,
    `• Talep Kodu: ${req.id}`,
    `• Konu / Tedavi: ${req.reason}`,
    `• Hekim Tercihi: ${req.doctor}`,
    `• Tercih Tarih: ${formatTurkishDate(req.date)}`,
    `• Tercih Saat: ${req.time} (Uygunluk onayı rica olunur)`,
    `• Ziyaret Türü: ${req.visitType === 'first' ? 'İlk Muayene' : 'Kontrol / Devam Tedavisi'}`,
    `• Ad Soyad: ${req.name}`,
    `• Telefon: ${req.phone}`,
  ];
  if (req.notes.trim()) {
    lines.push(`• Not: ${req.notes.trim()}`);
  }
  return lines.join('\n');
}

function downloadIcsReminder(req: SavedAppointmentRequest) {
  const [y, m, d] = req.date.split('-').map(Number);
  const [hh, mm] = req.time.split(':').map(Number);
  const pad = (n: number) => String(n).padStart(2, '0');
  const start = `${y}${pad(m)}${pad(d)}T${pad(hh)}${pad(mm)}00`;
  const endDate = new Date(y, m - 1, d, hh, mm + 30);
  const end = `${endDate.getFullYear()}${pad(endDate.getMonth() + 1)}${pad(
    endDate.getDate(),
  )}T${pad(endDate.getHours())}${pad(endDate.getMinutes())}00`;

  const description = [
    `Talep Kodu: ${req.id}`,
    `Konu: ${req.reason}`,
    `Hekim: ${req.doctor}`,
    `Not: Klinik tarafından onaylandıktan sonra kesinleşir.`,
    `Telefon: ${CLINIC_INFO.phones[0].label}`,
  ].join('\\n');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ozel Karatas Dis//Randevu Talebi//TR',
    'BEGIN:VEVENT',
    `UID:${req.id}@karatasdental`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Diş Muayenesi Talebi - ${req.reason}`,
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
  const minDate = useMemo(() => formatIsoDate(new Date()), []);
  const quickDates = useMemo(() => {
    const items: { iso: string; dayLabel: string; numLabel: string }[] = [];
    for (let i = 0; i < 5; i += 1) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      items.push(formatCompactDay(d));
    }
    return items;
  }, []);

  const [reason, setReason] = useState<string>(APPOINTMENT_REASONS[0]);
  const [doctor, setDoctor] = useState<string>('Fark Etmez (İlk Uygun Hekim)');
  const [date, setDate] = useState<string>(getDefaultDate);
  const [time, setTime] = useState<string>('10:00');
  const [visitType, setVisitType] = useState<'first' | 'followup'>('first');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    date?: string;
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
    if (preset.reason) setReason(preset.reason);
    if (preset.doctor) setDoctor(preset.doctor);
    if (preset.date) setDate(preset.date);
    setActiveReceipt(null);
  }, [preset]);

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
    const nextErrors: { name?: string; phone?: string; date?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Lütfen adınızı ve soyadınızı giriniz.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Lütfen geçerli bir telefon numarası giriniz.';
    }
    if (!date) {
      nextErrors.date = 'Lütfen tercih ettiğiniz tarihi seçiniz.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `KR-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const newRequest: SavedAppointmentRequest = {
      id: code,
      reason,
      doctor,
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
      await navigator.clipboard.writeText(buildAppointmentMessage(req));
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
      className="bg-[#E6F4F7] border-b border-[#CBE5EC] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0B7E96]">
            Online Randevu Talebi
          </p>
          <h2
            id="appointment-heading"
            className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0B2A35]"
          >
            Randevunuzu Planlayın
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3A5965]">
            İhtiyacınız olan işlemi, hekim tercihinizi ve size uygun tarih-saat
            aralığını seçerek detaylı randevu talebinizi hemen oluşturabilirsiniz.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 rounded-2xl border border-[#C6E2E9] bg-white p-6 sm:p-8 space-y-8 shadow-xs"
          >
            {/* Step 1 */}
            <div>
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B7E96] text-[13px] font-bold text-white shrink-0">
                  1
                </span>
                <h3 className="text-[16.5px] font-bold text-[#0B2A35] flex items-center gap-2">
                  <Stethoscope
                    className="h-4 w-4 text-[#0B7E96]"
                    aria-hidden="true"
                  />
                  <span>Tedavi veya Muayene Konusu</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {APPOINTMENT_REASONS.map((item) => {
                  const active = reason === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setReason(item);
                        setActiveReceipt(null);
                      }}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0B7E96] bg-[#E6F4F7] text-[#075C6E] font-semibold'
                          : 'border-[#CFE6EC] bg-[#F6FBFC] text-[#3A5965] hover:border-[#0B7E96]/55 hover:bg-white'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="pt-6 border-t border-[#E6F4F7]">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B7E96] text-[13px] font-bold text-white shrink-0">
                  2
                </span>
                <h3 className="text-[16.5px] font-bold text-[#0B2A35] flex items-center gap-2">
                  <UserRound
                    className="h-4 w-4 text-[#0B7E96]"
                    aria-hidden="true"
                  />
                  <span>Hekim Tercihi</span>
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    label: 'Fark Etmez (İlk Uygun Hekim)',
                    sub: 'En erken uygunluk',
                  },
                  ...DOCTORS.map((d) => ({ label: d.name, sub: d.title })),
                ].map((opt) => {
                  const active = doctor === opt.label;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setDoctor(opt.label);
                        setActiveReceipt(null);
                      }}
                      aria-pressed={active}
                      className={`min-h-[58px] rounded-xl border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0B7E96] bg-[#E6F4F7] text-[#075C6E]'
                          : 'border-[#CFE6EC] bg-[#F6FBFC] text-[#0B2A35] hover:border-[#0B7E96]/55 hover:bg-white'
                      }`}
                    >
                      <span className="block text-[14px] font-semibold leading-snug">
                        {opt.label}
                      </span>
                      <span className="mt-0.5 block text-[12px] text-[#5B7A86]">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="pt-6 border-t border-[#E6F4F7]">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B7E96] text-[13px] font-bold text-white shrink-0">
                  3
                </span>
                <h3 className="text-[16.5px] font-bold text-[#0B2A35] flex items-center gap-2">
                  <CalendarDays
                    className="h-4 w-4 text-[#0B7E96]"
                    aria-hidden="true"
                  />
                  <span>Tercih Ettiğiniz Tarih ve Saat</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-7">
                  <p className="text-[12.5px] font-medium text-[#5B7A86] mb-2">
                    Hızlı tarih seçimi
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
                              ? 'border-[#0B7E96] bg-[#0B7E96] text-white font-semibold'
                              : 'border-[#CFE6EC] bg-[#F6FBFC] text-[#3A5965] hover:border-[#0B7E96]/60'
                          }`}
                        >
                          <span className="block text-[11px] uppercase opacity-85">
                            {qd.dayLabel}
                          </span>
                          <span className="block text-[12.5px] mt-0.5 tabular-nums">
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
                    className="block text-[12.5px] font-medium text-[#5B7A86] mb-2"
                  >
                    Veya takvimden seçin
                  </label>
                  <input
                    id="appt-date"
                    type="date"
                    min={minDate}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setErrors((p) => ({ ...p, date: undefined }));
                      setActiveReceipt(null);
                    }}
                    className="w-full min-h-[48px] rounded-lg border border-[#BFE0E8] bg-white px-3.5 text-[14.5px] font-medium text-[#0B2A35] tabular-nums"
                  />
                  {errors.date && (
                    <p className="mt-1 text-[12.5px] text-[#075C6E] font-semibold">
                      {errors.date}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[12.5px] font-medium text-[#5B7A86] mb-2 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tercih edilen saat aralığı (Açılış: 09.00)</span>
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {APPOINTMENT_TIME_SLOTS.map((slot) => {
                    const active = time === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setTime(slot);
                          setActiveReceipt(null);
                        }}
                        aria-pressed={active}
                        className={`min-h-[40px] rounded-lg border text-[13.5px] font-medium tabular-nums transition-colors cursor-pointer ${
                          active
                            ? 'border-[#0B7E96] bg-[#0B7E96] text-white font-semibold'
                            : 'border-[#CFE6EC] bg-white text-[#3A5965] hover:border-[#0B7E96]/60'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-[12.5px] text-[#5B7A86]">
                  Klinik açılış saati 09.00&apos;dır. Seçtiğiniz saat kesin
                  randevu saati değil, tercih ettiğiniz aralıktır; güncel
                  uygunluk kliniğimizce teyit edilir.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="pt-6 border-t border-[#E6F4F7]">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0B7E96] text-[13px] font-bold text-white shrink-0">
                  4
                </span>
                <h3 className="text-[16.5px] font-bold text-[#0B2A35]">
                  İletişim Bilgileriniz
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="block text-[13.5px] font-semibold text-[#0B2A35] mb-1.5"
                  >
                    Ad Soyad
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
                    placeholder="Örn. Adınız Soyadınız"
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 text-[15px] text-[#0B2A35] placeholder:text-[#7E9BA6] ${
                      errors.name ? 'border-[#075C6E] bg-[#F3FAFC]' : 'border-[#BFE0E8]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-[12.5px] font-semibold text-[#075C6E]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="appt-phone"
                    className="block text-[13.5px] font-semibold text-[#0B2A35] mb-1.5"
                  >
                    Telefon Numarası
                  </label>
                  <input
                    id="appt-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="05XX XXX XX XX"
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 text-[15px] text-[#0B2A35] placeholder:text-[#7E9BA6] tabular-nums ${
                      errors.phone ? 'border-[#075C6E] bg-[#F3FAFC]' : 'border-[#BFE0E8]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[12.5px] font-semibold text-[#075C6E]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[13.5px] font-semibold text-[#0B2A35] mb-2">
                  Ziyaret Türü
                </p>
                <div className="inline-flex rounded-lg bg-[#E6F4F7] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setVisitType('first')}
                    className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      visitType === 'first'
                        ? 'bg-white text-[#075C6E] shadow-xs'
                        : 'text-[#3A5965] hover:text-[#0B2A35]'
                    }`}
                  >
                    İlk Muayene
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisitType('followup')}
                    className={`rounded-md px-4 py-2 text-[13.5px] font-semibold transition-colors cursor-pointer ${
                      visitType === 'followup'
                        ? 'bg-white text-[#075C6E] shadow-xs'
                        : 'text-[#3A5965] hover:text-[#0B2A35]'
                    }`}
                  >
                    Kontrol / Devam Tedavisi
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="appt-notes"
                  className="block text-[13.5px] font-semibold text-[#0B2A35] mb-1.5"
                >
                  Ek Not veya Şikayetiniz{' '}
                  <span className="font-normal text-[#5B7A86]">
                    (İsteğe bağlı)
                  </span>
                </label>
                <textarea
                  id="appt-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Örn. ağrı şikayeti, hassasiyet veya tercih ettiğiniz ek günler..."
                  className="w-full rounded-lg border border-[#BFE0E8] px-3.5 py-2.5 text-[14.5px] text-[#0B2A35] placeholder:text-[#7E9BA6] resize-y"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0B7E96] px-7 py-3 text-[15px] font-semibold text-white hover:bg-[#075C6E] transition-colors cursor-pointer"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                <span>Randevu Talebini Oluştur</span>
              </button>
            </div>
          </form>

          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            {activeReceipt ? (
              <div className="rounded-2xl border-2 border-[#0B7E96] bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2.5 text-[#0B7E96]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#E6F4F7]">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-wide">
                      Talep Özeti Hazır
                    </p>
                    <p className="text-[15px] font-bold text-[#0B2A35] tabular-nums">
                      Kod: {activeReceipt.id}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 space-y-2.5 border-y border-[#E6F4F7] py-4 text-[13.5px]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5B7A86]">İşlem</dt>
                    <dd className="font-semibold text-[#0B2A35] text-right">
                      {activeReceipt.reason}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5B7A86]">Hekim</dt>
                    <dd className="font-semibold text-[#0B2A35] text-right">
                      {activeReceipt.doctor}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5B7A86]">Tarih</dt>
                    <dd className="font-semibold text-[#0B2A35] text-right">
                      {formatTurkishDate(activeReceipt.date)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5B7A86]">Tercih Saat</dt>
                    <dd className="font-semibold text-[#0B2A35] tabular-nums">
                      {activeReceipt.time}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#5B7A86]">Hasta</dt>
                    <dd className="font-semibold text-[#0B2A35] text-right">
                      {activeReceipt.name}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 space-y-2.5">
                  <a
                    href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
                      buildAppointmentMessage(activeReceipt),
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0B7E96] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#075C6E] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp ile Onaya Gönder</span>
                  </a>

                  <a
                    href={CLINIC_INFO.phones[0].href}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#075C6E] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#054755] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Ara: {CLINIC_INFO.phones[0].label}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => downloadIcsReminder(activeReceipt)}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#CFE6EC] bg-white px-3 py-2 text-[12.5px] font-semibold text-[#0B2A35] hover:bg-[#F0F8FA] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Takvime Ekle</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(activeReceipt)}
                      className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#CFE6EC] bg-white px-3 py-2 text-[12.5px] font-semibold text-[#0B2A35] hover:bg-[#F0F8FA] cursor-pointer"
                    >
                      {copiedId === activeReceipt.id ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#0B7E96]"
                            aria-hidden="true"
                          />
                          <span className="text-[#0B7E96]">Kopyalandı</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Kopyala</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <p className="mt-4 text-[12px] leading-[1.55] text-[#5B7A86]">
                  Talep özeti cihazınıza kaydedildi. Kesin randevu onayı için
                  lütfen WhatsApp veya telefon üzerinden kliniğimizle paylaşınız.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-[#C6E2E9] bg-white p-6">
                <h3 className="text-[17px] font-bold text-[#0B2A35]">
                  Seçim Özeti
                </h3>
                <dl className="mt-4 space-y-3 text-[14px]">
                  <div className="pb-2.5 border-b border-[#EAF6F9]">
                    <dt className="text-[12px] text-[#5B7A86]">Konu / Tedavi</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B2A35]">
                      {reason}
                    </dd>
                  </div>
                  <div className="pb-2.5 border-b border-[#EAF6F9]">
                    <dt className="text-[12px] text-[#5B7A86]">Hekim Tercihi</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B2A35]">
                      {doctor}
                    </dd>
                  </div>
                  <div className="pb-2.5 border-b border-[#EAF6F9]">
                    <dt className="text-[12px] text-[#5B7A86]">
                      Tarih &amp; Saat
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[#0B2A35] tabular-nums">
                      {formatTurkishDate(date)} · {time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[12px] text-[#5B7A86]">Ziyaret Türü</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B2A35]">
                      {visitType === 'first'
                        ? 'İlk Muayene'
                        : 'Kontrol / Devam Tedavisi'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#EAF6F9] p-3.5 text-[12.5px] leading-[1.55] text-[#3A5965]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7E96]"
                    aria-hidden="true"
                  />
                  <span>
                    Talebiniz oluşturulduktan sonra WhatsApp ile tek dokunuşla
                    kliniğe iletebilir, telefonla teyit alabilir veya takvim
                    hatırlatıcısı (.ics) indirebilirsiniz.
                  </span>
                </div>
              </div>
            )}

            {savedRequests.length > 0 && (
              <div className="rounded-2xl border border-[#C6E2E9] bg-white p-5">
                <h4 className="text-[14px] font-bold text-[#0B2A35]">
                  Bu Cihazdaki Son Talepleriniz
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {savedRequests.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-[#DCEEF2] bg-[#F3FAFC] p-3 text-[12.5px]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-[#0B2A35]">
                            {item.reason}
                          </p>
                          <p className="mt-0.5 text-[#5B7A86] tabular-nums">
                            {item.id} · {item.date} · {item.time}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSaved(item.id)}
                          aria-label={`${item.id} talebini sil`}
                          className="p-1 text-[#5B7A86] hover:text-[#075C6E] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <a
                          href={`${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(
                            buildAppointmentMessage(item),
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0B7E96] hover:underline"
                        >
                          WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => downloadIcsReminder(item)}
                          className="font-semibold text-[#075C6E] hover:underline cursor-pointer"
                        >
                          Takvime Ekle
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
