import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  ClipboardList,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { PRODUCTS } from '../data/products';
import { matchesProductQuery } from '../lib/catalogue';
import { formatINR } from '../lib/format';
import { pathForTab } from '../lib/router';
import {
  DISPLAY_PHONE,
  OFFICIAL_EMAIL,
  createGeneralWhatsAppUrl,
} from '../lib/site';
import type { ActiveTab, Product } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  inquiryCount: number;
  onOpenInquiry: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectProduct: (product: Product) => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

interface SearchResultsProps {
  products: Product[];
  query: string;
  onPick: (product: Product) => void;
  onViewAll: () => void;
}

function SearchResults({ products, query, onPick, onViewAll }: SearchResultsProps) {
  if (!query.trim()) return null;

  if (products.length === 0) {
    return (
      <div className="p-4 text-sm text-slate-400">
        No products match <span className="font-semibold text-white">“{query}”</span>. Try “table”,
        “ball” or “net”.
      </div>
    );
  }

  return (
    <div>
      <ul className="max-h-80 space-y-1 overflow-y-auto p-2">
        {products.slice(0, 6).map((product) => (
          <li key={product.id}>
            <button
              type="button"
              onClick={() => onPick(product)}
              className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-white/[0.06]"
            >
              <img
                src={product.image}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-md border border-white/10 bg-black/30 object-contain p-1"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-white">
                  {product.name}
                </span>
                <span className="mt-0.5 block text-xs text-slate-400">
                  {formatINR(product.price)} · {product.category}
                </span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onViewAll}
        className="w-full border-t border-white/[0.08] px-4 py-3 text-left text-sm font-semibold text-brand hover:bg-white/[0.04]"
      >
        View all {products.length} results
      </button>
    </div>
  );
}

export function Header({
  activeTab,
  onNavigate,
  inquiryCount,
  onOpenInquiry,
  searchQuery,
  setSearchQuery,
  onSelectProduct,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);
  const mobileInputRef = useRef<HTMLInputElement>(null);

  const matchingProducts = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return PRODUCTS.filter((product) => matchesProductQuery(product, searchQuery));
  }, [searchQuery]);

  useEffect(() => {
    setMenuOpen(false);
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
  }, [activeTab]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setDesktopSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (event.key === '/' && !isTyping) {
        event.preventDefault();
        if (window.matchMedia('(min-width: 1024px)').matches) {
          desktopInputRef.current?.focus();
          setDesktopSearchOpen(true);
        } else {
          setMobileSearchOpen(true);
          window.setTimeout(() => mobileInputRef.current?.focus(), 0);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileSearchOpen) {
      window.setTimeout(() => mobileInputRef.current?.focus(), 0);
    }
  }, [mobileSearchOpen]);

  const go = (tab: ActiveTab) => {
    setMenuOpen(false);
    setMobileSearchOpen(false);
    onNavigate(tab);
  };

  const openResult = (product: Product) => {
    onSelectProduct(product);
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
  };

  const viewAllResults = () => {
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
    onNavigate('catalogue');
  };

  const whatsappUrl = createGeneralWhatsAppUrl();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-ink">
      <div className="hidden border-b border-white/[0.06] md:block">
        <div className="container-page flex h-9 items-center justify-between text-xs text-slate-400">
          <p>Factory-direct table tennis equipment · Meerut, India</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${OFFICIAL_EMAIL}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="h-3.5 w-3.5" />
              {OFFICIAL_EMAIL}
            </a>
            <a href="tel:+918791864565" className="flex items-center gap-1.5 hover:text-white">
              <Phone className="h-3.5 w-3.5" />
              {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-3 sm:h-[4.5rem]">
        <a
          href={pathForTab('home')}
          onClick={(event) => {
            event.preventDefault();
            go('home');
          }}
          className="shrink-0 rounded-md"
          aria-label="Grace Sport home"
        >
          <BrandLogo showSubtitle />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={pathForTab(item.id)}
                onClick={(event) => {
                  event.preventDefault();
                  go(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-white/[0.07] text-white'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div ref={searchRef} className="relative hidden lg:block">
            <form
              role="search"
              onSubmit={(event) => {
                event.preventDefault();
                viewAllResults();
              }}
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                ref={desktopInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setDesktopSearchOpen(true);
                }}
                onFocus={() => setDesktopSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    setDesktopSearchOpen(false);
                    desktopInputRef.current?.blur();
                  }
                }}
                placeholder="Search products"
                aria-label="Search products"
                className="field h-10 w-56 pl-9 pr-12 xl:w-64"
              />
              <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-sans text-[10px] text-slate-500 xl:block">
                /
              </kbd>
            </form>

            {desktopSearchOpen && (
              <div className="absolute right-0 top-full mt-2 w-96 overflow-hidden rounded-xl border border-white/[0.1] bg-surface shadow-2xl animate-fade-in">
                <SearchResults
                  products={matchingProducts}
                  query={searchQuery}
                  onPick={openResult}
                  onViewAll={viewAllResults}
                />
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((open) => !open);
              setMenuOpen(false);
            }}
            className="btn btn-quiet h-11 w-11 p-0 lg:hidden"
            aria-label="Search products"
            aria-expanded={mobileSearchOpen}
          >
            <Search className="h-5 w-5" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden h-11 px-4 sm:inline-flex"
            aria-label="Chat with Grace Sport on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden xl:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="btn btn-secondary relative h-11 px-3"
            aria-label={`Open quotation list, ${inquiryCount} items`}
          >
            <ClipboardList className="h-4 w-4" />
            <span className="hidden sm:inline">Quote</span>
            {inquiryCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                {inquiryCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((open) => !open);
              setMobileSearchOpen(false);
            }}
            className="btn btn-quiet h-11 w-11 p-0 lg:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="absolute inset-x-0 top-full border-b border-white/[0.08] bg-ink p-3 shadow-xl lg:hidden">
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              viewAllResults();
            }}
            className="relative"
          >
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              ref={mobileInputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search tables, balls, accessories…"
              aria-label="Search products"
              className="field h-11 pl-9 pr-10"
            />
            <button
              type="button"
              onClick={() => setMobileSearchOpen(false)}
              className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-slate-400 hover:text-white"
              aria-label="Close search"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
          {searchQuery.trim() && (
            <div className="mt-2 overflow-hidden rounded-lg border border-white/[0.08] bg-surface">
              <SearchResults
                products={matchingProducts}
                query={searchQuery}
                onPick={openResult}
                onViewAll={viewAllResults}
              />
            </div>
          )}
        </div>
      )}

      {menuOpen && (
        <div className="absolute inset-x-0 top-full border-b border-white/[0.08] bg-ink shadow-xl lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={pathForTab(item.id)}
                  onClick={(event) => {
                    event.preventDefault();
                    go(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold ${
                    isActive ? 'bg-white/[0.07] text-white' : 'text-slate-300 hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                </a>
              );
            })}

            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/[0.08] pt-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a href="tel:+918791864565" className="btn btn-secondary">
                <Phone className="h-4 w-4" />
                Call us
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}