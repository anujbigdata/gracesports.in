import { FileText, Lock, Mail, MapPin, MessageCircle, Phone, RotateCcw } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { pathForTab } from '../lib/router';
import {
  DISPLAY_PHONE,
  FACTORY_ADDRESS,
  OFFICIAL_EMAIL,
  createGeneralWhatsAppUrl,
} from '../lib/site';
import type { ActiveTab } from '../types';
import type { PolicyKind } from './PolicyModal';

interface FooterProps {
  onNavigate: (tab: ActiveTab) => void;
  onOpenPolicy: (policy: PolicyKind) => void;
}

const NAV: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'catalogue', label: 'Catalogue' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({ onNavigate, onOpenPolicy }: FooterProps) {
  return (
    <footer className="footer-surface">
      <div className="container-page py-12 sm:py-16">
        <div className="footer-cta mb-12 flex flex-col gap-6 p-6 sm:mb-16 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-300">
              Academy &amp; club orders
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              Planning a full academy setup?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
              Share your table count, flooring requirement and location. We will put together a
              factory-direct quotation for your academy or club.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <a
              href={createGeneralWhatsAppUrl(
                'Hello Grace Sport, I am planning an academy setup and would like a quotation.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Get a quotation
            </a>
            <a href="tel:+918791864565" className="btn btn-secondary">
              <Phone className="h-4 w-4" />
              Call us
            </a>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo showSubtitle />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Manufacturer, importer and exporter of table tennis equipment. Supplying tournament
              tables, balls, arena gear and academy accessories from Meerut since 2021.
            </p>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer navigation">
            <h2 className="text-sm font-bold text-white">Company</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={pathForTab(item.id)}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold text-white">Information</h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Privacy policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('refund')}
                  className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Refund &amp; returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="inline-flex items-center gap-2 text-slate-400 transition-colors hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Terms &amp; conditions
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold text-white">Contact</h2>
            <ul className="mt-3 space-y-3 text-sm text-slate-400">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span className="leading-relaxed">{FACTORY_ADDRESS}</span>
              </li>
              <li>
                <a
                  href="tel:+918791864565"
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {DISPLAY_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {OFFICIAL_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/[0.07] pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Grace Sport. All rights reserved.</p>
          <p>Made in Meerut, Uttar Pradesh · Shipping across India</p>
        </div>
      </div>
    </footer>
  );
}
