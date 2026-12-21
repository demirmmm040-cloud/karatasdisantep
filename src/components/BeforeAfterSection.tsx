import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../data/clinic';

export function BeforeAfterSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleScrollUpdate = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 340;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(0, idx), BEFORE_AFTER_CASES.length - 1));
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = first ? first.offsetWidth + 20 : 380;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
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
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % BEFORE_AFTER_CASES.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + BEFORE_AFTER_CASES.length) % BEFORE_AFTER_CASES.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activeCase =
    lightboxIndex !== null ? BEFORE_AFTER_CASES[lightboxIndex] : null;

  return (
    <section
      id="oncesi-sonrasi"
      aria-labelledby="before-after-heading"
      className="bg-[#0A3746] text-white py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#6FD3E3]">
              Vaka Örnekleri
            </p>
            <h2
              id="before-after-heading"
              className="mt-2 text-[28px] sm:text-[38px] font-semibold leading-[1.16] text-white"
            >
              Öncesi ve Sonrası
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#CBE4EA]">
              Tek karede işlem öncesi ve sonrası görünümü inceleyebilmeniz için
              fotoğrafları yana kaydırabilir veya üzerine tıklayarak tam boyutta
              açabilirsiniz.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Önceki fotoğraf"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/22 bg-white/10 text-white hover:bg-[#0B7E96] hover:border-[#4AC0D3] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Sonraki fotoğraf"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/22 bg-white/10 text-white hover:bg-[#0B7E96] hover:border-[#4AC0D3] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          onScroll={handleScrollUpdate}
          className="no-scrollbar mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {BEFORE_AFTER_CASES.map((item, idx) => (
            <article
              key={item.id}
              className="group snap-start shrink-0 w-[86%] sm:w-[48%] lg:w-[37%] flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white text-[#0B2A35] shadow-lg"
            >
              <span className="h-[3px] w-full bg-[#4AC0D3]" aria-hidden="true" />

              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${item.title} fotoğrafını büyüt`}
                className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#F0F8FA] cursor-zoom-in block"
              >
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span
                  className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#082E3A]/80 text-white backdrop-blur-xs transition-colors group-hover:bg-[#0B7E96]"
                  aria-hidden="true"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] font-semibold text-[#0B7E96]">
                    {item.label}
                  </p>
                  <h3 className="mt-1 text-[17px] font-semibold text-[#0B2A35]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.5] text-[#5B7A86]">
                  {item.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-2"
            role="group"
            aria-label="Galeri sayfaları"
          >
            {BEFORE_AFTER_CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`${item.label} fotoğrafına git`}
                aria-current={activeIndex === idx ? 'true' : undefined}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  activeIndex === idx
                    ? 'w-7 bg-[#6FD3E3]'
                    : 'w-2 bg-white/30 hover:bg-white/55'
                }`}
              />
            ))}
          </div>
          <p className="text-[12.5px] text-[#CBE4EA]">
            Yana kaydırarak 4 fotoğrafı inceleyebilirsiniz
          </p>
        </div>

        <p className="mt-6 border-t border-white/14 pt-5 text-[12.5px] leading-[1.6] text-[#A9CCD6] max-w-4xl">
          Bilgilendirme notu: Paylaşılan görseller bilgilendirme amaçlıdır. Her
          bireyin ağız ve diş yapısı farklı olduğundan uygulanacak tedavi ve
          ulaşılacak sonuç kişiye göre değişiklik gösterebilir. Yayına almadan
          önce hasta açık rızası ve yürürlükteki sağlık tanıtım mevzuatına
          uygunluk kontrol edilmelidir.
        </p>
      </div>

      {activeCase && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCase.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06232C]/92 p-3 sm:p-6 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Görseli kapat"
            className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#0B7E96] transition-colors cursor-pointer"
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
            aria-label="Önceki görsel"
            className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#0B7E96] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div
            className="max-w-3xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full overflow-hidden rounded-2xl bg-[#082E3A] border border-white/18">
              <img
                src={activeCase.imageSrc}
                alt={activeCase.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] w-full object-contain mx-auto"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-[12.5px] font-semibold text-[#6FD3E3]">
                {activeCase.label} · {lightboxIndex + 1} /{' '}
                {BEFORE_AFTER_CASES.length}
              </p>
              <h3 className="mt-1 text-[18px] font-semibold text-white">
                {activeCase.title}
              </h3>
              <p className="mt-1 text-[13.5px] text-[#CBE4EA]">
                {activeCase.note}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((lightboxIndex + 1) % BEFORE_AFTER_CASES.length);
            }}
            aria-label="Sonraki görsel"
            className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#0B7E96] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
