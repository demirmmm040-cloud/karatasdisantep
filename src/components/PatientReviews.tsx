import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import {
  CLINIC_INFO,
  GOOGLE_REVIEWS_SUMMARY,
  PATIENT_REVIEWS,
} from '../data/clinic';

function FiveStars() {
  return (
    <span
      className="inline-flex items-center gap-0.5 text-[#0B7E96]"
      aria-label="5 üzerinden 5 yıldız"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5 fill-current"
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export function PatientReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const maxIndex = Math.max(0, PATIENT_REVIEWS.length - itemsPerView);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join('')
      .toLocaleUpperCase('tr-TR');

  const visibleReviews = showAll
    ? PATIENT_REVIEWS
    : PATIENT_REVIEWS.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section
      id="yorumlar"
      aria-labelledby="reviews-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#0B7E96]">
              Google Yorumları
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0B2A35]"
            >
              Hastalarımızın Deneyimleri
            </h2>
            <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14.5px] text-[#3A5965]">
              <FiveStars />
              <span className="font-semibold text-[#0B2A35] tabular-nums">
                {GOOGLE_REVIEWS_SUMMARY.rating}/{GOOGLE_REVIEWS_SUMMARY.scale}
              </span>
              <span className="text-[#BFE0E8]" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">
                {GOOGLE_REVIEWS_SUMMARY.totalCount} Google yorumu
              </span>
              <span className="text-[#BFE0E8]" aria-hidden="true">
                ·
              </span>
              <span>5 yıldızlı seçki ({PATIENT_REVIEWS.length} yorum)</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#CFE6EC] bg-[#F3FAFC] px-4 text-[13.5px] font-semibold text-[#0B2A35] hover:border-[#0B7E96] hover:text-[#0B7E96] transition-colors cursor-pointer"
            >
              {showAll ? (
                <>
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span>Kaydırılabilir Görünüm</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                  <span>Tümünü Göster ({PATIENT_REVIEWS.length})</span>
                </>
              )}
            </button>

            {!showAll && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Önceki yorumlar"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#CFE6EC] bg-white text-[#0B2A35] hover:border-[#0B7E96] hover:text-[#0B7E96] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Sonraki yorumlar"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#CFE6EC] bg-white text-[#0B2A35] hover:border-[#0B7E96] hover:text-[#0B7E96] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>

        <div
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          aria-live="polite"
        >
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#CFE6EC] bg-[#F3FAFC] p-6 transition-colors hover:border-[#0B7E96]/55"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0B7E96] text-white text-[13px] font-bold shrink-0"
                      aria-hidden="true"
                    >
                      {getInitials(review.author)}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-semibold text-[#0B2A35] leading-tight truncate">
                        {review.author}
                      </h3>
                      <p className="text-[12.5px] text-[#5B7A86] mt-0.5">
                        {review.relativeDate} · Google
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <FiveStars />
                </div>

                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#28444F]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B7E96] hover:text-[#075C6E] hover:underline underline-offset-4 self-start"
              >
                <span>Google Haritalar&apos;da Gör</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {!showAll ? (
            <div className="flex items-center gap-3 text-[13px] text-[#3A5965] tabular-nums">
              <span>
                Gösterilen: {currentIndex + 1}–
                {Math.min(currentIndex + itemsPerView, PATIENT_REVIEWS.length)} /{' '}
                {PATIENT_REVIEWS.length}
              </span>
              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label="Yorum sayfaları"
              >
                {Array.from({ length: Math.min(8, maxIndex + 1) }).map(
                  (_, i) => {
                    const targetIdx =
                      maxIndex + 1 <= 8
                        ? i
                        : Math.round((i / 7) * maxIndex);
                    const active =
                      Math.abs(currentIndex - targetIdx) <=
                      (maxIndex + 1 <= 8 ? 0 : 1);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setCurrentIndex(targetIdx)}
                        aria-label={`Bölüm ${i + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          active
                            ? 'w-6 bg-[#0B7E96]'
                            : 'w-2 bg-[#BFE0E8] hover:bg-[#82C4D2]'
                        }`}
                      />
                    );
                  },
                )}
              </div>
            </div>
          ) : (
            <p className="text-[13px] text-[#3A5965] tabular-nums">
              Toplam {PATIENT_REVIEWS.length} adet 5 yıldızlı yorum listeleniyor.
            </p>
          )}

          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#CFE6EC] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#0B2A35] hover:border-[#0B7E96] hover:text-[#0B7E96] transition-colors self-start sm:self-auto"
          >
            <span>Tüm Google Yorumlarını Aç</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-5 text-[12.5px] leading-[1.6] text-[#5B7A86] max-w-4xl">
          {GOOGLE_REVIEWS_SUMMARY.note}
        </p>
      </div>
    </section>
  );
}
