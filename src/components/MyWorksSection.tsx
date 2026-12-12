import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Wrench, X } from 'lucide-react';
import type { WorkGalleryItem } from '../config/siteConfig';
import {
  filterWorksByCategory,
  getOptimizedWorkImageVariants,
  getWorkFilterCategories,
} from '../utils/plumbingSite';

interface MyWorksSectionProps {
  works: WorkGalleryItem[];
  onEnquireWork: (serviceId: string) => void;
}

export const MyWorksSection: React.FC<MyWorksSectionProps> = ({
  works,
  onEnquireWork,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);

  const categories = useMemo(() => getWorkFilterCategories(works), [works]);
  const filteredWorks = useMemo(
    () => filterWorksByCategory(works, activeCategory),
    [works, activeCategory]
  );

  const selectedIndex = useMemo(
    () => filteredWorks.findIndex((item) => item.id === selectedWorkId),
    [filteredWorks, selectedWorkId]
  );
  const selectedWork =
    selectedIndex >= 0
      ? filteredWorks[selectedIndex]
      : works.find((item) => item.id === selectedWorkId) ?? null;

  useEffect(() => {
    if (!selectedWork) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedWorkId(null);
      } else if (event.key === 'ArrowRight' && filteredWorks.length > 1) {
        const nextIndex = (selectedIndex + 1) % filteredWorks.length;
        setSelectedWorkId(filteredWorks[nextIndex].id);
      } else if (event.key === 'ArrowLeft' && filteredWorks.length > 1) {
        const prevIndex =
          (selectedIndex - 1 + filteredWorks.length) % filteredWorks.length;
        setSelectedWorkId(filteredWorks[prevIndex].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork, selectedIndex, filteredWorks]);

  if (works.length === 0) return null;

  const handleOpenNext = () => {
    if (filteredWorks.length <= 1 || selectedIndex < 0) return;
    const nextIndex = (selectedIndex + 1) % filteredWorks.length;
    setSelectedWorkId(filteredWorks[nextIndex].id);
  };

  const handleOpenPrev = () => {
    if (filteredWorks.length <= 1 || selectedIndex < 0) return;
    const prevIndex =
      (selectedIndex - 1 + filteredWorks.length) % filteredWorks.length;
    setSelectedWorkId(filteredWorks[prevIndex].id);
  };

  return (
    <section
      id="my-works"
      className="scroll-mt-20 py-14 sm:py-16 border-b border-[#E6E2D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
            My Works
          </h2>
          <p className="mt-2.5 text-base text-[#334766] leading-relaxed">
            Completed borewell &amp; hand pump, tap, pipe, bathroom fitting, and overhead tank work in Bareilly — filter by service and tap any photo to view full details.
          </p>
        </div>

        {/* Filter capsules */}
        <div
          role="group"
          aria-label="Filter works by category"
          className="mt-6 flex flex-wrap items-center gap-2.5"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[42px] px-4 py-2 rounded-[50px] text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6] ${
                  isActive
                    ? 'bg-[#1D54A6] text-white'
                    : 'bg-white text-[#0F1F3D] border border-[#DCD7CD] hover:border-[#1D54A6] hover:text-[#1D54A6]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Image-only gallery grid */}
        <div
          data-testid="my-works-grid"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {filteredWorks.map((item) => {
            const variants = getOptimizedWorkImageVariants(item.src);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedWorkId(item.id)}
                aria-label={`View details for ${item.title}`}
                className="group block w-full overflow-hidden rounded-xl border border-[#E3DFD7] bg-[#F2F0EB] text-left cursor-pointer hover:border-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <picture>
                  {variants && (
                    <source
                      type="image/webp"
                      srcSet={variants.srcSet}
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 46vw, 92vw"
                    />
                  )}
                  <img
                    src={variants?.webp480 ?? item.src}
                    alt={item.alt}
                    width={480}
                    height={358}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-[4/3] object-cover block transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                </picture>
              </button>
            );
          })}
        </div>
      </div>

      {/* Big-size Lightbox Modal with important details */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F1F3D]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          onClick={() => setSelectedWorkId(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E3DFD7] bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#E6E2D8]">
              <p className="text-sm font-medium text-[#334766]">
                {selectedWork.categoryLabel} · {selectedWork.locality}
              </p>
              <button
                type="button"
                aria-label="Close work details"
                onClick={() => setSelectedWorkId(null)}
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-[#DCD7CD] bg-white text-[#0F1F3D] hover:border-[#1D54A6] hover:text-[#1D54A6] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 items-start">
              <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#E3DFD7] bg-[#F2F0EB]">
                <picture>
                  {(() => {
                    const modalVariants = getOptimizedWorkImageVariants(selectedWork.src);
                    return modalVariants ? (
                      <source
                        type="image/webp"
                        srcSet={modalVariants.webp840}
                      />
                    ) : null;
                  })()}
                  <img
                    src={selectedWork.src}
                    alt={selectedWork.alt}
                    width={840}
                    height={627}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-[4/3] object-cover block"
                  />
                </picture>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                <div>
                  <h3
                    id="work-modal-title"
                    className="font-display text-xl sm:text-2xl font-bold text-[#0F1F3D]"
                  >
                    {selectedWork.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-2 text-sm text-[#334766]">
                    <MapPin
                      className="w-4 h-4 text-[#1D54A6] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{selectedWork.locality}</span>
                  </div>

                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#334766]">
                    <div>
                      <p className="font-semibold text-[#0F1F3D]">Work done</p>
                      <p className="mt-1">{selectedWork.workSummary}</p>
                    </div>

                    <div>
                      <p className="font-semibold text-[#0F1F3D] flex items-center gap-1.5">
                        <Wrench
                          className="w-4 h-4 text-[#1D54A6] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Parts & fittings used</span>
                      </p>
                      <p className="mt-1">{selectedWork.partsUsed}</p>
                    </div>

                    <div>
                      <p className="font-semibold text-[#0F1F3D]">Result</p>
                      <p className="mt-1">{selectedWork.outcome}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#contact"
                    onClick={() => {
                      onEnquireWork(selectedWork.serviceId);
                      setSelectedWorkId(null);
                    }}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold hover:bg-[#174488] transition-colors whitespace-nowrap"
                  >
                    Enquire for similar work
                  </a>

                  {filteredWorks.length > 1 && (
                    <div className="flex items-center gap-2 ml-auto">
                      <button
                        type="button"
                        aria-label="Previous work photo"
                        onClick={handleOpenPrev}
                        className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-[#DCD7CD] bg-white text-[#0F1F3D] hover:border-[#1D54A6] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next work photo"
                        onClick={handleOpenNext}
                        className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-[50px] border border-[#DCD7CD] bg-white text-[#0F1F3D] hover:border-[#1D54A6] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
