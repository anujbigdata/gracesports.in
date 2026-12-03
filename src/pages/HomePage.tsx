import { ArrowRight, Layers } from 'lucide-react';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { CATEGORIES, PRODUCTS } from '../data/products';
import type { ActiveTab, CategoryId, Product } from '../types';

interface HomePageProps {
  onNavigate: (tab: ActiveTab) => void;
  onSelectCategory: (category: CategoryId) => void;
  onSelectProduct: (product: Product) => void;
  onAddToInquiry: (product: Product) => void;
  inquiryProductIds: Set<string>;
}

export function HomePage({
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onAddToInquiry,
  inquiryProductIds,
}: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((product) => product.featured).slice(0, 4);

  return (
    <div>
      <Hero onExploreCatalogue={() => onNavigate('catalogue')} />

      <section className="section">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Shop by category
              </p>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                Equipment for every part of the game
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Tables, balls, court equipment and training accessories — all supplied directly from
                our Meerut factory.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalogue')}
              className="btn btn-secondary shrink-0"
            >
              View all products
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  onSelectCategory(category.id);
                  onNavigate('catalogue');
                }}
                className="surface product-card group overflow-hidden text-left"
              >
                <span className="block aspect-square overflow-hidden bg-[radial-gradient(circle_at_50%_38%,rgba(255,255,255,0.075),transparent_65%)] p-3">
                  <img
                    src={category.image}
                    alt=""
                    width={400}
                    height={400}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="block border-t border-white/[0.07] p-3">
                  <span className="block text-sm font-semibold text-white transition-colors group-hover:text-red-300">
                    {category.name}
                  </span>
                  <span className="mt-1 hidden truncate text-[11px] text-slate-400 sm:block">
                    {category.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Popular right now</p>
              <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
                Best-selling equipment
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalogue')}
              className="btn btn-quiet self-start text-red-300 hover:bg-white/[0.06] hover:text-red-200 sm:self-auto"
            >
              See the full catalogue
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToInquiry={onAddToInquiry}
                isInInquiry={inquiryProductIds.has(product.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </div>
  );
}