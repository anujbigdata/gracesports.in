import { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Glass } from 'glisse';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { useBodyScrollLock, useEscapeKey, useFocusTrap } from '../lib/useDialog';

const INITIAL_COUNT = 12;
const PAGE_SIZE = 12;

export function GallerySection() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxOpen = activeIndex !== null;

  useBodyScrollLock(lightboxOpen);
  useEscapeKey(lightboxOpen, () => setActiveIndex(null));
  useFocusTrap(lightboxOpen, lightboxRef);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current === null ? null : (current + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, showNext, showPrevious]);

  const visibleItems = GALLERY_ITEMS.slice(0, visibleCount);
  const remaining = GALLERY_ITEMS.length - visibleItems.length;
  const currentPhoto = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section className="section">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Gallery</p>
            <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Grace Sport in action
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Tournament tables, academy installations, arena equipment and products from our
              factory.
            </p>
          </div>
          <p className="text-sm text-slate-400">{GALLERY_ITEMS.length} photos</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visibleItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="gallery-card group relative aspect-[4/3] overflow-hidden p-1.5 text-left"
              aria-label={`Open photo: ${item.title}`}
            >
              <span className="relative block h-full w-full overflow-hidden rounded-[0.95rem] bg-black/25">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  width={item.width ?? 720}
                  height={item.height ?? 540}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20">
                  <span className="flex h-10 w-10 scale-90 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-0 shadow-2xl backdrop-blur-md transition-all group-hover:scale-100 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>

        {remaining > 0 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
              className="btn btn-secondary"
            >
              Show {Math.min(remaining, PAGE_SIZE)} more photos
            </button>
          </div>
        )}
      </div>

      {currentPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-lg sm:p-6"
          onClick={() => setActiveIndex(null)}
          role="presentation"
        >
          <Glass
            ref={lightboxRef}
            variant="regular"
            tabIndex={-1}
            className="lightbox-glass relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden p-3 animate-fade-in sm:p-4"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={(event) => {
              if (touchStart === null) return;
              const difference = touchStart - event.changedTouches[0].clientX;
              if (difference > 45) showNext();
              if (difference < -45) showPrevious();
              setTouchStart(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={currentPhoto.title}
          >
            <div className="flex shrink-0 items-center justify-between px-1 pb-3 text-sm text-slate-300">
              <span>
                {(activeIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
              </span>
              <Button
                icon={<X className="h-5 w-5" />}
                variant="glass"
                className="glisse-icon-btn"
                aria-label="Close photo"
                data-autofocus
                onClick={() => setActiveIndex(null)}
              />
            </div>

            <img
              src={currentPhoto.image}
              alt={currentPhoto.title}
              className="max-h-[68dvh] min-h-0 w-full flex-1 rounded-2xl border border-white/10 bg-black object-contain"
            />

            <div className="mt-3 flex shrink-0 items-center justify-between gap-3">
              <Button
                icon={<ChevronLeft className="h-5 w-5" />}
                variant="glass"
                className="glisse-cta flex-1 sm:flex-none"
                onClick={showPrevious}
                aria-label="Previous photo"
              >
                Previous
              </Button>
              <Button
                variant="glass"
                className="glisse-cta flex-1 sm:flex-none"
                onClick={showNext}
                aria-label="Next photo"
              >
                Next
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </Glass>
        </div>
      )}
    </section>
  );
}
