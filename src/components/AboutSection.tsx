import { useState } from 'react';
import { CLINIC_IMAGES, CLINIC_INFO } from '../data/clinic';
import { ClinicLogo } from './ClinicLogo';

export function AboutSection() {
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
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#CFE6EC] bg-[#F0F8FA] shadow-sm">
              {!imageError ? (
                <img
                  src={CLINIC_IMAGES.reception}
                  alt="Sakin ve aydınlık diş polikliniği bekleme salonu ve karşılama alanı"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#EAF6F9] p-8 text-center">
                  <span className="text-base font-semibold text-[#0B2A35]">
                    {CLINIC_INFO.name}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
              <ClinicLogo variant="showcase" />
              <div>
                <p className="text-[13px] font-semibold text-[#0B7E96]">
                  Hakkımızda
                </p>
                <h2
                  id="about-heading"
                  className="mt-1 text-[26px] sm:text-[32px] font-semibold text-[#0B2A35] leading-tight"
                >
                  Özel Karataş Ağız ve Diş Polikliniği
                </h2>
              </div>
            </div>

            <div className="space-y-4 text-[15.5px] leading-[1.7] text-[#3A5965]">
              <p>
                Gaziantep Şahinbey&apos;de hizmet veren Özel Karataş Ağız ve Diş
                Polikliniği olarak, her hastamızın kliniğimizden kendini
                dinlenmiş, bilgilendirilmiş ve güvende hissederek ayrılmasına
                önem veriyoruz.
              </p>
              <p>
                Ağız ve diş sağlığı uygulamalarının her aşamasında sade ve
                anlaşılır bir bilgilendirme dili kullanmaya özen gösteririz.
                Tedavi öncesinde beklentilerinizi birlikte değerlendirir,
                hijyen ve hasta konforunu merkezde tutan sakin bir klinik ortamı
                sunarız.
              </p>
              <p>
                Bizim için iyi bir klinik deneyimi; yalnızca yapılan işlemle
                değil, karşılıklı güvene dayalı iletişim ve güler yüzlü
                yaklaşımla başlar.
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-[#D4E8EE] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-[14px] font-semibold text-[#0B2A35]">
                  Konum
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[#3A5965]">
                  {CLINIC_INFO.address}
                </p>
              </div>
              <div>
                <p className="text-[14px] font-semibold text-[#0B2A35]">
                  Açılış Bilgisi
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.55] text-[#3A5965] tabular-nums">
                  {CLINIC_INFO.openingNote}
                </p>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-[#5B7A86]">
                  Güncel kapanış saatleri için telefonla bilgi alabilirsiniz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
