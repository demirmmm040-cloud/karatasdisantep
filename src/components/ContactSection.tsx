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

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Lütfen adınızı ve soyadınızı giriniz.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Lütfen geçerli bir telefon numarası giriniz.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Lütfen en az 10 karakterlik bir mesaj yazınız.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildFormattedMessage = () =>
    [
      `Merhaba, Özel Karataş Ağız ve Diş Polikliniği.`,
      `Ad Soyad: ${name.trim()}`,
      `Telefon: ${phone.trim()}`,
      `Mesaj: ${message.trim()}`,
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
      className="bg-[#E6F4F7] border-t border-[#CBE5EC] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0B7E96]">İletişim</p>
          <h2
            id="contact-heading"
            className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0B2A35]"
          >
            Bizimle İletişime Geçin
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3A5965]">
            Bilgi almak veya randevu planlamak için telefon numaralarımızdan ya
            da WhatsApp hattımızdan doğrudan ulaşabilirsiniz.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="rounded-2xl border border-[#C6E2E9] bg-white p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F4F7] text-[#0B7E96] shrink-0">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#5B7A86]">
                    Telefon Numaraları
                  </p>
                  <div className="mt-1 flex flex-col gap-1.5">
                    {CLINIC_INFO.phones.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="inline-flex items-baseline gap-2.5 text-[16px] font-semibold text-[#0B2A35] hover:text-[#0B7E96] transition-colors tabular-nums"
                      >
                        <span>{item.label}</span>
                        <span className="text-[12.5px] font-normal text-[#5B7A86]">
                          {item.type}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#E6F4F7]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F4F7] text-[#0B7E96] shrink-0">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#5B7A86]">Adres</p>
                  <p className="mt-1 text-[15px] font-medium leading-[1.55] text-[#0B2A35]">
                    {CLINIC_INFO.address}
                  </p>
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B7E96] hover:underline underline-offset-4"
                  >
                    <span>Google Haritalar&apos;da Yol Tarifi</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-[#E6F4F7]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F4F7] text-[#0B7E96] shrink-0">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#5B7A86]">
                    Açılış Saati
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#0B2A35] tabular-nums">
                    {CLINIC_INFO.openingNote}
                  </p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#5B7A86]">
                    {CLINIC_INFO.openingDetail}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E6F4F7] flex flex-col sm:flex-row gap-3">
                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B7E96] px-4 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#075C6E] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#BFE0E8] bg-[#F3FAFC] px-4 py-2.5 text-[14.5px] font-semibold text-[#0B2A35] hover:border-[#0B7E96] hover:text-[#0B7E96] transition-colors"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>{CLINIC_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#C6E2E9] bg-white">
              <div className="aspect-[16/10] w-full bg-[#F0F8FA]">
                <iframe
                  title="Özel Karataş Ağız ve Diş Polikliniği Google Haritası"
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
            <div className="rounded-2xl border border-[#C6E2E9] bg-white p-6 sm:p-7">
              <h3 className="text-[20px] font-bold text-[#0B2A35]">
                Mesaj Hazırlama Formu
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#3A5965]">
                Bilgilerinizi aşağıdaki alanlara yazarak doğrudan WhatsApp
                mesajı oluşturabilir veya metni kopyalayabilirsiniz.
              </p>

              <form
                onSubmit={handleWhatsAppSubmit}
                noValidate
                className="mt-6 space-y-4"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13.5px] font-semibold text-[#0B2A35] mb-1.5"
                  >
                    Ad Soyad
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
                    placeholder="Örn. Adınız Soyadınız"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'contact-name-error' : undefined
                    }
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 py-2.5 text-[15px] text-[#0B2A35] bg-white placeholder:text-[#7E9BA6] transition-colors ${
                      errors.name
                        ? 'border-[#075C6E] bg-[#F3FAFC]'
                        : 'border-[#BFE0E8] focus:border-[#0B7E96]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#075C6E]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[13.5px] font-semibold text-[#0B2A35] mb-1.5"
                  >
                    Telefon
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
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
                    className={`w-full min-h-[46px] rounded-lg border px-3.5 py-2.5 text-[15px] text-[#0B2A35] bg-white placeholder:text-[#7E9BA6] tabular-nums transition-colors ${
                      errors.phone
                        ? 'border-[#075C6E] bg-[#F3FAFC]'
                        : 'border-[#BFE0E8] focus:border-[#0B7E96]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="contact-phone-error"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#075C6E]"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13.5px] font-semibold text-[#0B2A35] mb-1.5"
                  >
                    Mesaj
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
                    placeholder="Bilgi almak istediğiniz konuyu kısaca yazabilirsiniz."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#0B2A35] bg-white placeholder:text-[#7E9BA6] transition-colors resize-y ${
                      errors.message
                        ? 'border-[#075C6E] bg-[#F3FAFC]'
                        : 'border-[#BFE0E8] focus:border-[#0B7E96]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-[12.5px] font-semibold text-[#075C6E]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B7E96] px-5 py-3 text-[14.5px] font-semibold text-white hover:bg-[#075C6E] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp ile İlet</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#BFE0E8] bg-white px-4 py-3 text-[14px] font-semibold text-[#0B2A35] hover:bg-[#F3FAFC] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-[#0B7E96]"
                          aria-hidden="true"
                        />
                        <span className="text-[#0B7E96]">Kopyalandı</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#CFE6EC] bg-[#F3FAFC] p-4">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0B7E96]"
                  aria-hidden="true"
                />
                <p className="text-[12.5px] leading-[1.6] text-[#3A5965]">
                  <strong className="font-semibold text-[#0B2A35]">
                    Teknik bilgilendirme:
                  </strong>{' '}
                  Bu formda şu an sunucu taraflı e-posta gönderimi bağlı
                  değildir; bilgileriniz bir sunucuda saklanmaz veya otomatik
                  gönderilmez. Doğrudan e-posta iletimi için backend API (ör.
                  Express <span className="font-mono text-[12px]">/api/contact</span>
                  ) ile Resend, SMTP veya Formspree entegrasyonu eklenmelidir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
