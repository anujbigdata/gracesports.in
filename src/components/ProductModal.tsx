import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Factory,
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  Truck,
  X,
} from 'lucide-react';
import { useBodyScrollLock, useEscapeKey, useFocusTrap } from '../lib/useDialog';
import { formatINR } from '../lib/format';
import { createProductWhatsAppUrl, DISPLAY_PHONE } from '../lib/site';
import type { Product, ProductVariation } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToInquiry: (product: Product, quantity: number, variation?: ProductVariation) => void;
  isInInquiry?: boolean;
  onNextProduct?: () => void;
  onPrevProduct?: () => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToInquiry,
  isInInquiry = false,
  onNextProduct,
  onPrevProduct,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [selectedVariation, setSelectedVariation] = useState<ProductVariation | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = Boolean(product);

  useBodyScrollLock(open);
  useEscapeKey(open, onClose);
  useFocusTrap(open, dialogRef);

  useEffect(() => {
    if (!product) return;
    setQuantity(1);
    setActiveImage('');
    setSelectedVariation(product.variations?.[0] ?? null);
  }, [product?.id]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') onPrevProduct?.();
      if (event.key === 'ArrowRight') onNextProduct?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onNextProduct, onPrevProduct]);

  if (!product) return null;

  const currentPrice = selectedVariation?.price ?? product.price;
  const currentOriginalPrice = selectedVariation?.originalPrice ?? product.originalPrice;
  const currentImage = activeImage || product.image;
  const totalPrice = currentPrice * quantity;
  const whatsappUrl = createProductWhatsAppUrl(
    product,
    quantity,
    selectedVariation?.name,
    currentPrice,
  );

  const images = product.galleryImages?.length ? [product.image, ...product.galleryImages] : [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 sm:items-center sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-white/[0.1] bg-surface shadow-2xl sm:rounded-2xl animate-fade-in"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-3 sm:px-6">
          <span className="truncate text-xs font-semibold uppercase tracking-wider text-slate-400">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            {onPrevProduct && (
              <button
                type="button"
                onClick={onPrevProduct}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white"
                aria-label="Previous product"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            {onNextProduct && (
              <button
                type="button"
                onClick={onNextProduct}
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white"
                aria-label="Next product"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-white/[0.06] hover:text-white"
              data-autofocus
              aria-label="Close product details"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto overscroll-contain p-4 sm:p-6">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <div className="space-y-3">
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-white/[0.08] bg-black/30 p-4 sm:p-6">
                <img
                  src={currentImage}
                  alt={product.name}
                  width={900}
                  height={675}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>

              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(image)}
                      className={`flex h-14 w-16 shrink-0 items-center justify-center rounded-lg border bg-black/30 p-1 ${
                        currentImage === image ? 'border-brand' : 'border-white/10 opacity-70'
                      }`}
                      aria-label={`View image ${index + 1}`}
                    >
                      <img
                        src={image}
                        alt=""
                        width={64}
                        height={56}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <Factory className="mb-1.5 h-4 w-4 text-brand" aria-hidden="true" />
                  <span className="block font-semibold text-slate-200">Factory direct</span>
                  <span className="text-[11px] text-slate-500">Made in Meerut</span>
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <Truck className="mb-1.5 h-4 w-4 text-brand" aria-hidden="true" />
                  <span className="block font-semibold text-slate-200">Pan-India delivery</span>
                  <span className="text-[11px] text-slate-500">Freight quoted separately</span>
                </div>
              </div>
            </div>

            <div>
              <h2
                id="product-modal-title"
                className="text-2xl font-extrabold leading-tight text-white sm:text-3xl"
              >
                {product.name}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">{product.shortDescription}</p>

              {product.variations && product.variations.length > 0 && (
                <div className="mt-5">
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Select option
                  </span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {product.variations.map((variation) => {
                      const isSelected = selectedVariation?.id === variation.id;
                      return (
                        <button
                          key={variation.id}
                          type="button"
                          onClick={() => setSelectedVariation(variation)}
                          className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                            isSelected
                              ? 'border-brand bg-brand/10 text-white'
                              : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]'
                          }`}
                        >
                          <span className="block text-xs font-semibold">{variation.name}</span>
                          <span className="mt-0.5 block text-xs text-red-300">
                            {formatINR(variation.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-baseline gap-3 border-y border-white/[0.08] py-4">
                <span className="text-3xl font-extrabold text-white">{formatINR(totalPrice)}</span>
                {currentOriginalPrice && currentOriginalPrice > currentPrice && (
                  <span className="text-sm text-slate-500 line-through">
                    {formatINR(currentOriginalPrice * quantity)}
                  </span>
                )}
                {quantity > 1 && (
                  <span className="text-xs text-slate-400">
                    {formatINR(currentPrice)} × {quantity}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Quantity
                </span>
                <div className="flex items-center rounded-lg border border-white/[0.1] bg-white/[0.04] p-0.5">
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-md text-slate-300 hover:bg-white/[0.08] hover:text-white"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold text-white">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => value + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-md text-slate-300 hover:bg-white/[0.08] hover:text-white"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order or enquire on WhatsApp
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onAddToInquiry(product, quantity, selectedVariation ?? undefined)}
                    className={`btn h-11 border text-xs ${
                      isInInquiry
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-white/[0.1] bg-white/[0.04] text-slate-200 hover:bg-white/[0.08]'
                    }`}
                  >
                    {isInInquiry ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {isInInquiry ? 'In quote list' : 'Add to quote'}
                  </button>
                  <a
                    href="tel:+918791864565"
                    className="btn btn-secondary h-11 text-xs"
                    aria-label={`Call Grace Sport on ${DISPLAY_PHONE}`}
                  >
                    <PhoneCall className="h-4 w-4" />
                    Call us
                  </a>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Highlights
                </h3>
                <ul className="space-y-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-4">
                  {product.description
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map((line) => (
                      <li key={line} className="flex gap-2 text-sm leading-snug text-slate-300">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
                </ul>
              </div>

              {(product.specifications.length > 0 || product.dimensions || product.weight) && (
                <div className="mt-4">
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Specifications
                  </h3>
                  <dl className="divide-y divide-white/[0.06] overflow-hidden rounded-lg border border-white/[0.07] text-xs">
                    {product.specifications.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4 px-3 py-2.5">
                        <dt className="text-slate-400">{spec.label}</dt>
                        <dd className="text-right font-semibold text-white">{spec.value}</dd>
                      </div>
                    ))}
                    {product.dimensions && (
                      <div className="flex justify-between gap-4 px-3 py-2.5">
                        <dt className="text-slate-400">Dimensions</dt>
                        <dd className="text-right font-semibold text-white">{product.dimensions}</dd>
                      </div>
                    )}
                    {product.weight && (
                      <div className="flex justify-between gap-4 px-3 py-2.5">
                        <dt className="text-slate-400">Weight</dt>
                        <dd className="text-right font-semibold text-white">{product.weight}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}