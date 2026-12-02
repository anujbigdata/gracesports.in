import { useMemo } from 'react';
import { MessageCircle, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { matchesProductQuery } from '../lib/catalogue';
import { createGeneralWhatsAppUrl } from '../lib/site';
import type { CategoryId, Product } from '../types';

interface CataloguePageProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectProduct: (product: Product) => void;
  onAddToInquiry: (product: Product) => void;
  inquiryProductIds: Set<string>;
}

export function CataloguePage({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  setSearchQuery,
  onSelectProduct,
  onAddToInquiry,
  inquiryProductIds,
}: CataloguePageProps) {
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) return false;
      return matchesProductQuery(product, searchQuery);
    }).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [selectedCategory, searchQuery]);

  return (
    <div className="py-8 sm:py-12">
      <div className="container-page">
        <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div>
            <p className="eyebrow">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Factory-direct catalogue
            </p>
            <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              Table tennis catalogue
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Browse our range and request a quotation on WhatsApp. Bulk and academy pricing is
              available on every product.
            </p>
          </div>

          <a
            href={createGeneralWhatsAppUrl(
              'Hello Grace Sport, please share your latest wholesale price list for academies.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            Request price list
          </a>
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 py-4 no-scrollbar sm:mx-0 sm:px-0 sm:py-6">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
              selectedCategory === 'all'
                ? 'border-brand bg-brand text-white'
                : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:bg-white/[0.06] hover:text-white'
            }`}
          >
            All products
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={selectedCategory === category.id}
              className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                selectedCategory === category.id
                  ? 'border-brand bg-brand text-white'
                  : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:bg-white/[0.06] hover:text-white'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <p className="text-sm text-slate-400">
            {selectedCategory === 'sportswear' && filteredProducts.length === 0 ? (
              <span className="font-semibold text-white">Made to order</span>
            ) : (
              <>
                <strong className="font-semibold text-white">{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </>
            )}
          </p>

          {searchQuery && (
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
              <Search className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              “{searchQuery}”
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="rounded p-0.5 text-slate-400 hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          )}
        </div>

        {filteredProducts.length === 0 ? (
          <div className="surface flex flex-col items-center justify-center px-6 py-16 text-center">
            <SlidersHorizontal className="h-10 w-10 text-slate-600" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold text-white">
              {selectedCategory === 'sportswear' && !searchQuery
                ? 'Sportswear is made to order'
                : 'No products found'}
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              {selectedCategory === 'sportswear' && !searchQuery
                ? 'We produce academy kits, team jerseys and training wear on request. Share your quantity and design requirements on WhatsApp for a quotation.'
                : 'Try a different search term or browse another category.'}
            </p>
            {selectedCategory === 'sportswear' && !searchQuery ? (
              <a
                href={createGeneralWhatsAppUrl(
                  'Hello Grace Sport, I would like a quotation for academy jerseys and sportswear.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-5"
              >
                <MessageCircle className="h-4 w-4" />
                Request sportswear quote
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory('all');
                }}
                className="btn btn-primary mt-5"
              >
                Reset filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToInquiry={onAddToInquiry}
                isInInquiry={inquiryProductIds.has(product.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}