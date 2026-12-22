import {
  HeartHandshake,
  MessageSquareText,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { TRUST_PILLARS, type TrustPillar } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

function PillarIcon({
  icon,
  className,
}: {
  icon: TrustPillar['icon'];
  className: string;
}) {
  switch (icon) {
    case 'heart':
      return <HeartHandshake className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'message':
      return <MessageSquareText className={className} aria-hidden="true" />;
    case 'smile':
      return <Smile className={className} aria-hidden="true" />;
  }
}

export function TrustSection() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="trust-heading"
      className="bg-[#0B2545] text-white py-16 sm:py-20 lg:py-22"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl text-start">
          <h2
            id="trust-heading"
            className="text-[28px] sm:text-[36px] font-semibold text-white"
          >
            {t.trust.heading}
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68] text-[#CBD9EA]">
            {t.trust.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_PILLARS.map((pillar) => {
            const copy = t.trust.items[pillar.id];
            return (
              <article
                key={pillar.id}
                className="relative flex flex-col overflow-hidden rounded-xl border border-white/14 bg-white/[0.06] p-6 text-start transition-colors duration-200 hover:bg-white/[0.1] hover:border-[#5B9AD6]/45"
              >
                <span
                  className="absolute inset-x-0 top-0 h-[3px] bg-[#5B9AD6]"
                  aria-hidden="true"
                />
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#5B9AD6]/20 text-[#93C5F2]">
                  <PillarIcon icon={pillar.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-[17px] font-semibold text-white">
                  {copy.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#CBD9EA]">
                  {copy.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
