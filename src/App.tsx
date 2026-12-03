import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PRODUCTS } from './data/products';
import { pathForTab, tabFromLocation } from './lib/router';
import { applyPageMeta } from './lib/seo';
import type { ActiveTab, CategoryId, InquiryItem, Product, ProductVariation } from './types';
import type { PolicyKind } from './components/PolicyModal';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((module) => ({ default: module.HomePage })),
);
const CataloguePage = lazy(() =>
  import('./pages/CataloguePage').then((module) => ({ default: module.CataloguePage })),
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((module) => ({ default: module.AboutSection })),
);
const GallerySection = lazy(() =>
  import('./components/GallerySection').then((module) => ({ default: module.GallerySection })),
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((module) => ({ default: module.ContactSection })),
);
const ProductModal = lazy(() =>
  import('./components/ProductModal').then((module) => ({ default: module.ProductModal })),
);
const InquiryDrawer = lazy(() =>
  import('./components/InquiryDrawer').then((module) => ({ default: module.InquiryDrawer })),
);
const PolicyModal = lazy(() =>
  import('./components/PolicyModal').then((module) => ({ default: module.PolicyModal })),
);

function SiteBackdrop() {
  return (
    <div className="site-backdrop" aria-hidden="true">
      <div className="backdrop-grid" />
      <div className="backdrop-orb orb-brand" />
      <div className="backdrop-orb orb-cyan" />
      <div className="backdrop-orb orb-amber" />
      <div className="backdrop-noise" />
    </div>
  );
}

function PageFallback() {
  return (
    <div className="container-page py-16 sm:py-24" aria-hidden="true">
      <div className="h-3 w-28 animate-pulse rounded-full bg-white/[0.06]" />
      <div className="mt-5 h-9 w-72 max-w-full animate-pulse rounded-full bg-white/[0.06]" />
      <div className="mt-3 h-4 w-96 max-w-full animate-pulse rounded-full bg-white/[0.04]" />
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="surface h-64 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function getItemKey(item: InquiryItem): string {
  return item.variation ? `${item.product.id}-${item.variation.id}` : item.product.id;
}

function readInquiryItems(): InquiryItem[] {
  try {
    const saved = localStorage.getItem('grace_sports_inquiry');
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    tabFromLocation(window.location.pathname, window.location.hash),
  );
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [inquiryDrawerOpen, setInquiryDrawerOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKind | null>(null);
  const [inquiryItems, setInquiryItems] = useState<InquiryItem[]>(readInquiryItems);

  const navigate = useCallback((tab: ActiveTab) => {
    const path = pathForTab(tab);
    if (window.location.pathname !== path || window.location.hash) {
      window.history.pushState({ tab }, '', path);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const initialTab = tabFromLocation(window.location.pathname, window.location.hash);
    const initialPath = pathForTab(initialTab);
    if (window.location.pathname !== initialPath || window.location.hash) {
      window.history.replaceState({ tab: initialTab }, '', initialPath);
    }

    const handlePopState = () => {
      setActiveTab(tabFromLocation(window.location.pathname, window.location.hash));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    applyPageMeta(activeTab);
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem('grace_sports_inquiry', JSON.stringify(inquiryItems));
    } catch {
      /* storage can be unavailable in private mode */
    }
  }, [inquiryItems]);

  const inquiryProductIds = useMemo(
    () => new Set(inquiryItems.map((item) => item.product.id)),
    [inquiryItems],
  );

  const removeItem = useCallback((itemKey: string) => {
    setInquiryItems((current) => current.filter((item) => getItemKey(item) !== itemKey));
  }, []);

  const updateQuantity = useCallback(
    (itemKey: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(itemKey);
        return;
      }
      setInquiryItems((current) =>
        current.map((item) => (getItemKey(item) === itemKey ? { ...item, quantity } : item)),
      );
    },
    [removeItem],
  );

  const addToInquiry = useCallback(
    (product: Product, quantity = 1, variation?: ProductVariation) => {
      const selectedVariation =
        variation ?? (product.variations?.length ? product.variations[0] : undefined);
      const key = selectedVariation
        ? `${product.id}-${selectedVariation.id}`
        : product.id;

      setInquiryItems((current) => {
        const existing = current.find((item) => getItemKey(item) === key);
        if (existing) {
          return current.map((item) =>
            getItemKey(item) === key ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [...current, { product, quantity, variation: selectedVariation }];
      });
    },
    [],
  );

  const clearInquiry = useCallback(() => setInquiryItems([]), []);

  const showNextProduct = useCallback(() => {
    setSelectedProduct((current) => {
      if (!current) return null;
      const index = PRODUCTS.findIndex((product) => product.id === current.id);
      return PRODUCTS[(index + 1) % PRODUCTS.length];
    });
  }, []);

  const showPreviousProduct = useCallback(() => {
    setSelectedProduct((current) => {
      if (!current) return null;
      const index = PRODUCTS.findIndex((product) => product.id === current.id);
      return PRODUCTS[(index - 1 + PRODUCTS.length) % PRODUCTS.length];
    });
  }, []);

  const closeProduct = useCallback(() => setSelectedProduct(null), []);
  const closeInquiry = useCallback(() => setInquiryDrawerOpen(false), []);
  const closePolicy = useCallback(() => setActivePolicy(null), []);

  return (
    <div className="relative flex min-h-dvh flex-col">
      <SiteBackdrop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Header
        activeTab={activeTab}
        onNavigate={navigate}
        inquiryCount={inquiryItems.length}
        onOpenInquiry={() => setInquiryDrawerOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectProduct={setSelectedProduct}
      />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<PageFallback />}>
          {activeTab === 'home' && (
            <HomePage
              onNavigate={navigate}
              onSelectCategory={setSelectedCategory}
              onSelectProduct={setSelectedProduct}
              onAddToInquiry={addToInquiry}
              inquiryProductIds={inquiryProductIds}
            />
          )}

          {activeTab === 'catalogue' && (
            <CataloguePage
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSelectProduct={setSelectedProduct}
              onAddToInquiry={addToInquiry}
              inquiryProductIds={inquiryProductIds}
            />
          )}

          {activeTab === 'about' && <AboutSection />}
          {activeTab === 'gallery' && <GallerySection />}
          {activeTab === 'contact' && <ContactSection />}
        </Suspense>
      </main>

      <Footer onNavigate={navigate} onOpenPolicy={setActivePolicy} />

      {selectedProduct && (
        <Suspense fallback={null}>
          <ProductModal
            product={selectedProduct}
            onClose={closeProduct}
            onAddToInquiry={addToInquiry}
            isInInquiry={inquiryProductIds.has(selectedProduct.id)}
            onNextProduct={showNextProduct}
            onPrevProduct={showPreviousProduct}
          />
        </Suspense>
      )}

      {inquiryDrawerOpen && (
        <Suspense fallback={null}>
          <InquiryDrawer
            isOpen={inquiryDrawerOpen}
            onClose={closeInquiry}
            items={inquiryItems}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeItem}
            onClearAll={clearInquiry}
          />
        </Suspense>
      )}

      {activePolicy && (
        <Suspense fallback={null}>
          <PolicyModal policy={activePolicy} onClose={closePolicy} />
        </Suspense>
      )}
    </div>
  );
}