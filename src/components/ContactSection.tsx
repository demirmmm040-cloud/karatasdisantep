import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Info,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

interface FormErrors {
  name?: boolean;
  phone?: boolean;
  message?: boolean;
}

export function ContactSection() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = true;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = true;
    }
    if (message.trim().length < 10) {
      nextErrors.message = true;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedMessage = () =>
    [
      t.contact.whatsappGreeting,
      `${t.contact.whatsappNameLabel}: ${name.trim()}`,
      `${t.contact.whatsappPhoneLabel}: ${phone.trim()}`,
      `${t.contact.whatsappMessageLabel}: ${message.trim()}`,
    ].join('\n');

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = encodeURIComponent(buildFormattedMessage());
    window.location.href = `${CLINIC_INFO.whatsappUrl}?text=${text}`;
  };

  const handleCopyMessage = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildFormattedMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="iletisim"
      aria-labelledby="contact-heading"
      className="bg-[#EBF2F9] border-t border-[#C9D8EA] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-start">
          <p className="text-[13px] font-semibold text-[#104E8B]">
            {t.contact.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0D1F35]"
          >
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3B516B]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[#C6D6E8] bg-white p-6 space-y-5 text-start">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EBF2F9] text-[#104E8B] shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#59708A]">
                    {t.contact.phonesLabel}
                  </p>
                  <div className="mt-1 flex flex-col gap-1.5">
                    {CLINIC_INFO.phones.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="inline-flex flex-wrap items-baseline gap-2.5 text-[16px] font-semibold text-[#0D1F35] hover:text-[#104E8B] transition-colors tabular-nums"
                      >
                        <span dir="ltr">{item.label}</span>
                        <span className="text-[12.5px] font-normal text-[#59708A]">
                          {t.clinic.phoneTypes[item.typeKey]}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#EBF2F9]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EBF2F9] text-[#104E8B] shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#59708A]">
                    {t.contact.addressLabel}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1 text-[15px] font-medium leading-[1.55] text-[#0D1F35] text-start"
                  >
                    {CLINIC_INFO.address}
                  </p>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#104E8B] hover:underline underline-offset-4"
                  >
                    <span>{t.contact.directionsCta}</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#EBF2F9]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EBF2F9] text-[#104E8B] shrink-0">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#59708A]">
                    {t.contact.openingLabel}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#0D1F35] tabular-nums">
                    {t.clinic.openingNote}
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#59708A]">
                    {t.clinic.openingDetail}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#EBF2F9] flex flex-col sm:flex-row gap-3">
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#104E8B] px-4 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact.whatsappCta}</span>
                </a>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#B5CAE2] bg-[#F5F8FC] px-4 py-2.5 text-[14.5px] font-semibold text-[#0D1F35] hover:border-[#104E8B] hover:text-[#104E8B] transition-colors"
                >
                  <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#C6D6E8] bg-white">
              <div className="aspect-[16/10] w-full bg-[#F2F6FB]">
                <iframe
                  title={t.a11y.mapTitle}
                  src={CLINIC_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#C6D6E8] bg-white p-6 sm:p-7 text-start">
              <h3 className="text-[20px] font-bold text-[#0D1F35]">
                {t.contact.formTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#3B516B]">
                {t.contact.formSubtitle}
              </p>

              <form
                onSubmit={handleWhatsAppSubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13.5px] font-semibold text-[#0D1F35] mb-1.5"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder={t.contact.namePlaceholder}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 py-2.5 text-[15px] text-[#0D1F35] bg-white placeholder:text-[#7A90A8] transition-colors ${
                      errors.name
                        ? 'border-[#0B3B6B] bg-[#F5F8FC]'
                        : 'border-[#B5CAE2] focus:border-[#104E8B]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#0B3B6B]"
                    >
                      {t.contact.errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[13.5px] font-semibold text-[#0D1F35] mb-1.5"
                  >
                    {t.contact.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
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
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? 'contact-phone-error' : undefined
                    }
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 py-2.5 text-[15px] text-[#0D1F35] bg-white placeholder:text-[#7A90A8] tabular-nums transition-colors text-start rtl:text-end ${
                      errors.phone
                        ? 'border-[#0B3B6B] bg-[#F5F8FC]'
                        : 'border-[#B5CAE2] focus:border-[#104E8B]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="contact-phone-error"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#0B3B6B]"
                    >
                      {t.contact.errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13.5px] font-semibold text-[#0D1F35] mb-1.5"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((p) => ({ ...p, message: undefined }));
                      }
                    }}
                    placeholder={t.contact.messagePlaceholder}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#0D1F35] bg-white placeholder:text-[#7A90A8] transition-colors resize-y ${
                      errors.message
                        ? 'border-[#0B3B6B] bg-[#F5F8FC]'
                        : 'border-[#B5CAE2] focus:border-[#104E8B]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#0B3B6B]"
                    >
                      {t.contact.errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#104E8B] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.contact.whatsappSubmit}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#B5CAE2] bg-white px-4 py-3 text-[14px] font-semibold text-[#0D1F35] hover:bg-[#F5F8FC] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-[#104E8B]"
                          aria-hidden="true"
                        />
                        <span className="text-[#104E8B]">{t.contact.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{t.contact.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#C6D6E8] bg-[#F5F8FC] p-4">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#104E8B]"
                  aria-hidden="true"
                />
                <p className="text-[12.5px] leading-[1.6] text-[#3B516B]">
                  <strong className="font-semibold text-[#0D1F35]">
                    {t.contact.techNoteTitle}
                  </strong>{' '}
                  {t.contact.techNoteBodyBefore}
                  <span dir="ltr" className="font-mono text-[12px]">
                    /api/contact
                  </span>
                  {t.contact.techNoteBodyAfter}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
