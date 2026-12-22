import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Film } from 'lucide-react';
import { CLINIC_VIDEOS } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';

export function VideoGallerySection() {
  const { t, isRtl } = useLanguage();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScrollUpdate = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 20 : 340;
    const idx = Math.round(Math.abs(el.scrollLeft) / step);
    setActiveIndex(Math.min(Math.max(0, idx), CLINIC_VIDEOS.length - 1));
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 20 : 340;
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

  const handlePlay = (currentIdx: number) => {
    videoRefs.current.forEach((video, idx) => {
      if (idx !== currentIdx && video && !video.paused) {
        video.pause();
      }
    });
    setActiveIndex(currentIdx);
  };

  return (
    <section
      id="klinik-videolari"
      aria-labelledby="video-gallery-heading"
      className="bg-white border-b border-[#D3DFEC] py-14 sm:py-18 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div className="max-w-2xl text-start">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#104E8B]">
              <Film className="h-4 w-4" aria-hidden="true" />
              <span>{t.videos.eyebrow}</span>
            </p>
            <h2
              id="video-gallery-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-semibold leading-[1.18] text-[#0D1F35]"
            >
              {t.videos.heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3B516B]">
              {t.videos.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={t.a11y.prevVideo}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#C6D6E8] bg-[#F5F8FC] text-[#0D1F35] hover:bg-[#104E8B] hover:border-[#104E8B] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft
                className="h-5 w-5 rtl:rotate-180"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={t.a11y.nextVideo}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#C6D6E8] bg-[#F5F8FC] text-[#0D1F35] hover:bg-[#104E8B] hover:border-[#104E8B] hover:text-white transition-colors cursor-pointer"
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
          className="no-scrollbar mt-9 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {CLINIC_VIDEOS.map((video, idx) => {
            const copy = t.videos.items[video.id];
            return (
              <article
                key={video.id}
                className="snap-start shrink-0 w-[82%] sm:w-[48%] lg:w-[38%] flex flex-col overflow-hidden rounded-2xl border border-[#C6D6E8] bg-[#F5F8FC] shadow-xs"
              >
                <span className="h-[3px] w-full bg-[#104E8B]" aria-hidden="true" />

                <div className="relative aspect-[9/14] w-full max-h-[500px] bg-[#071A31] flex items-center justify-center overflow-hidden">
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => handlePlay(idx)}
                    aria-label={copy.title}
                    className="h-full w-full object-contain bg-[#071A31]"
                  >
                    {t.a11y.videoUnsupported}
                  </video>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between bg-white text-start">
                  <div>
                    <p className="text-[12px] font-semibold text-[#104E8B]">
                      {copy.label}
                    </p>
                    <h3 className="mt-1 text-[17px] font-semibold text-[#0D1F35]">
                      {copy.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-[#59708A]">
                    {copy.description}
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
            aria-label={t.a11y.videoPagination}
          >
            {CLINIC_VIDEOS.map((video, idx) => {
              const copy = t.videos.items[video.id];
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`${copy.label} - ${t.a11y.goToItemSuffix}`}
                  aria-current={activeIndex === idx ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx
                      ? 'w-7 bg-[#104E8B]'
                      : 'w-2 bg-[#B5CAE2] hover:bg-[#7EB6EC]'
                  }`}
                />
              );
            })}
          </div>
          <p className="text-[12.5px] text-[#59708A]">{t.videos.hint}</p>
        </div>

        <p className="mt-5 border-t border-[#D3DFEC] pt-4 text-[12.5px] leading-[1.6] text-[#59708A] max-w-4xl text-start">
          {t.videos.note}
        </p>
      </div>
    </section>
  );
}
