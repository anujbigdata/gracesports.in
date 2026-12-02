import { Check, Eye, MessageCircle, Plus } from 'lucide-react';
import { formatINR, productPriceLabel } from '../lib/format';
import { createProductWhatsAppUrl } from '../lib/site';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToInquiry: (product: Product) => void;
  isInInquiry?: boolean;
}

export function ProductCard({
  product,
  onSelect,
  onAddToInquiry,
  isInInquiry = false,
}: ProductCardProps) {
  return (
    <article className="surface group flex h-full flex-col overflow-hidden transition-colors hover:border-white/20">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-black/20 p-4 text-left sm:p-5"
        aria-label={`View ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          width={900}
          height={675}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-md border border-white/10 bg-black/60 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
          {product.badge ?? product.category}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="text-sm font-semibold leading-snug text-white sm:text-base">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="text-left transition-colors hover:text-red-300"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-1 hidden line-clamp-2 text-xs leading-relaxed text-slate-400 sm:block">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            <span className="block text-[10px] uppercase tracking-wide text-slate-500">Price</span>
            <span className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-white sm:text-xl">
                {productPriceLabel(product)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && !product.variations && (
                <span className="text-xs text-slate-500 line-through">
                  {formatINR(product.originalPrice)}
                </span>
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              if (product.variations?.length) onSelect(product);
              else onAddToInquiry(product);
            }}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
              isInInquiry
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.09] hover:text-white'
            }`}
            aria-label={isInInquiry ? 'Already in quote list' : 'Add to quote list'}
            title={isInInquiry ? 'Already in quote list' : 'Add to quote list'}
          >
            {isInInquiry ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="btn btn-secondary h-10 flex-1 px-2 text-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            Details
          </button>
          <a
            href={createProductWhatsAppUrl(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand text-white transition-colors hover:bg-brand-dark"
            aria-label={`Ask about ${product.name} on WhatsApp`}
            title="Ask on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}