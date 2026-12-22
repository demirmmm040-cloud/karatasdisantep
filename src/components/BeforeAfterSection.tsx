import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

export function BeforeAfterSection() {
  const { t, isRtl } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleScrollUpdate = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 340;
    const idx = Math.round(Math.abs(el.scrollLeft) / cardWidth);
    setActiveIndex(Math.min(Math.max(0, idx), BEFORE_AFTER_CASES.length - 1));
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 20 : 380;
    const signedDelta = isRtl ? -direction * step : direction * step;
    el.scrollBy({ left: signedDelta, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const target = el.children[index] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      });
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => {
          if (prev === null) return null;
          const step = isRtl ? -1 : 1;
          return (prev + step + BEFORE_AFTER_CASES.length) % BEFORE_AFTER_CASES.length;
        });
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => {
          if (prev === null) return null;
          const step = isRtl ? 1 : -1;
          return (prev + step + BEFORE_AFTER_CASES.length) % BEFORE_AFTER_CASES.length;
        });
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, isRtl]);

  const activeCase =
    lightboxIndex !== null ? BEFORE_AFTER_CASES[lightboxIndex] : null;
  const activeCopy = activeCase ? t.beforeAfter.items[activeCase.id] : null;

  return (
    <section
      id="oncesi-sonrasi"
      aria-labelledby="before-after-heading"
      className="bg-[#0D2D54] text-white py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div className="max-w-2xl text-start">
            <p className="text-[13px] font-semibold text-[#7EB6EC]">
              {t.beforeAfter.eyebrow}
            </p>
            <h2
              id="before-after-heading"
              className="mt-2 text-[28px] sm:text-[38px] font-semibold leading-[1.16] text-white"
            >
              {t.beforeAfter.heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#CBD9EA]">
              {t.beforeAfter.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={t.a11y.prevImage}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/22 bg-white/10 text-white hover:bg-[#104E8B] hover:border-[#5B9AD6] transition-colors cursor-pointer"
            >
              <ChevronLeft
                className="h-5 w-5 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={t.a11y.nextImage}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/22 bg-white/10 text-white hover:bg-[#104E8B] hover:border-[#5B9AD6] transition-colors cursor-pointer"
            >
              <ChevronRight
                className="h-5 w-5 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleScrollUpdate}
          className="no-scrollbar mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {BEFORE_AFTER_CASES.map((item, idx) => {
            const copy = t.beforeAfter.items[item.id];
            return (
              <article
                key={item.id}
                className="group snap-start shrink-0 w-[86%] sm:w-[48%] lg:w-[37%] flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white text-[#0D1F35] shadow-lg text-start"
              >
                <span className="h-[3px] w-full bg-[#5B9AD6]" aria-hidden="true" />

                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${copy.title} - ${t.a11y.enlargeSuffix}`}
                  className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#F2F6FB] cursor-zoom-in block"
                >
                  <img
                    src={item.imageSrc}
                    alt={copy.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span
                    className="absolute bottom-3 end-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2545]/80 text-white backdrop-blur-xs transition-colors group-hover:bg-[#104E8B]"
                    aria-hidden="true"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[12px] font-semibold text-[#104E8B]">
                      {copy.label}
                    </p>
                    <h3 className="mt-1 text-[17px] font-semibold text-[#0D1F35]">
                      {copy.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-[1.5] text-[#59708A]">
                    {copy.note}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-2"
            role="group"
            aria-label={t.a11y.galleryPagination}
          >
            {BEFORE_AFTER_CASES.map((item, idx) => {
              const copy = t.beforeAfter.items[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`${copy.label} - ${t.a11y.goToItemSuffix}`}
                  aria-current={activeIndex === idx ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx
                      ? 'w-7 bg-[#7EB6EC]'
                      : 'w-2 bg-white/30 hover:bg-white/55'
                  }`}
                />
              );
            })}
          </div>
          <p className="text-[12.5px] text-[#CBD9EA]">{t.beforeAfter.hint}</p>
        </div>

        <p className="mt-6 border-t border-white/14 pt-5 text-[12.5px] leading-[1.6] text-[#A5BDD8] max-w-4xl text-start">
          {t.beforeAfter.note}
        </p>
      </div>

      {activeCase && activeCopy && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCopy.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A31]/92 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label={t.a11y.closeImage}
            className="absolute top-4 end-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#104E8B] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (lightboxIndex - 1 + BEFORE_AFTER_CASES.length) %
                  BEFORE_AFTER_CASES.length,
              );
            }}
            aria-label={t.a11y.prevImage}
            className="absolute start-3 sm:start-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#104E8B] transition-colors cursor-pointer"
          >
            <ChevronLeft
              className="h-6 w-6 rtl:rotate-180"
              aria-hidden="true"
            />
          </button>

          <div
            className="max-w-3xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full overflow-hidden rounded-2xl bg-[#0B2545] border border-white/18">
              <img
                src={activeCase.imageSrc}
                alt={activeCopy.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-full object-contain mx-auto"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-[12.5px] font-semibold text-[#7EB6EC] tabular-nums">
                {activeCopy.label} · {lightboxIndex + 1} /{' '}
                {BEFORE_AFTER_CASES.length}
              </p>
              <h3 className="mt-1 text-[18px] font-semibold text-white">
                {activeCopy.title}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#CBD9EA]">
                {activeCopy.note}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % BEFORE_AFTER_CASES.length);
            }}
            aria-label={t.a11y.nextImage}
            className="absolute end-3 sm:end-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#104E8B] transition-colors cursor-pointer"
          >
            <ChevronRight
              className="h-6 w-6 rtl:rotate-180"
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </section>
  );
}
