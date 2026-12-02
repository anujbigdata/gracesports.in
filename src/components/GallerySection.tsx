import { useCallback, useEffect, useRef, useState } from 'react';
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
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              Tournament tables, academy installations, arena equipment and products from our factory.
            </p>
          </div>
          <p className="text-sm text-slate-500">{GALLERY_ITEMS.length} photos</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visibleItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/[0.08] bg-surface"
              aria-label={`Open photo: ${item.title}`}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                width={item.width ?? 720}
                height={item.height ?? 540}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
                <span className="flex h-9 w-9 scale-90 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6"
          onClick={() => setActiveIndex(null)}
          role="presentation"
        >
          <div
            ref={lightboxRef}
            tabIndex={-1}
            className="relative flex w-full max-w-5xl flex-col"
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
            <div className="flex items-center justify-between px-1 pb-3 text-sm text-slate-300">
              <span>
                {(activeIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.06] text-white hover:bg-white/[0.12]"
                data-autofocus
              aria-label="Close photo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <img
              src={currentPhoto.image}
              alt={currentPhoto.title}
              className="max-h-[78dvh] w-full rounded-xl border border-white/10 bg-black object-contain"
            />

            <div className="mt-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={showPrevious}
                className="btn btn-secondary h-11 flex-1 sm:flex-none sm:px-6"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
                Previous
              </button>
              <button
                type="button"
                onClick={showNext}
                className="btn btn-secondary h-11 flex-1 sm:flex-none sm:px-6"
                aria-label="Next photo"
              >
                Next
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}