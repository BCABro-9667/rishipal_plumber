import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { ClientReviewItem } from '../config/siteConfig';
import { getNextSlideIndex } from '../utils/plumbingSite';

interface ReviewsSectionProps {
  reviews: ClientReviewItem[];
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ reviews }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = reviews.length;

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, 1, total));
    }, 6000);

    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  if (total === 0) return null;

  const goPrev = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, -1, total));
  };

  const goNext = () => {
    setActiveIndex((prev) => getNextSlideIndex(prev, 1, total));
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-20 py-14 sm:py-20 border-b border-[#E6E2D8] bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
            Client reviews
          </h2>
          <p className="mt-2.5 text-base text-[#334766] leading-relaxed">
            Feedback from households across Bareilly for tap, pipe, bathroom, and tank repairs.
          </p>
        </div>

        {total > 1 && (
          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className="text-sm font-medium text-[#334766] tabular-nums mr-1"
              aria-live="polite"
            >
              {activeIndex + 1} / {total}
            </span>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-[#DCD7CD] bg-white text-[#0F1F3D] hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-[#DCD7CD] bg-white text-[#0F1F3D] hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Full-screen-width horizontal sliding carousel (one review at a time) */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Client reviews slider"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="mt-8 w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
      >
        <div
          data-testid="reviews-slider-track"
          className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {reviews.map((review, index) => (
            <article
              key={review.id}
              aria-hidden={index !== activeIndex}
              className="w-full shrink-0 px-4 sm:px-6"
            >
              <div className="max-w-6xl mx-auto p-6 sm:p-10 lg:p-12 rounded-2xl border border-[#E3DFD7] bg-[#FAF9F6]">
                <div
                  className="flex items-center gap-1.5 text-[#1D54A6]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 fill-[#1D54A6] text-[#1D54A6]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 font-display text-lg sm:text-2xl lg:text-[1.65rem] font-medium leading-relaxed text-[#0F1F3D] max-w-4xl">
                  “{review.comment}”
                </blockquote>

                <div className="mt-6 pt-5 border-t border-[#E6E2D8] text-sm sm:text-base text-[#334766]">
                  <span className="font-semibold text-[#0F1F3D]">
                    {review.customerName}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{review.locality}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{review.serviceLabel}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {total > 1 && (
        <div
          className="mt-6 max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Select review slide"
        >
          {reviews.map((review, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={`dot-${review.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show review ${index + 1} from ${review.customerName}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 rounded-[50px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6] ${
                  isSelected
                    ? 'w-8 bg-[#1D54A6]'
                    : 'w-2.5 bg-[#CFCAC0] hover:bg-[#9BA5B4]'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};
