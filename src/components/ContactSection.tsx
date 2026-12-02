import { useState } from 'react';
import { Building2, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  DISPLAY_PHONE,
  FACTORY_ADDRESS,
  OFFICIAL_EMAIL,
  createGeneralWhatsAppUrl,
} from '../lib/site';

const MAP_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3488.8169137686755!2d77.6797059!3d29.022409699999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c65ddec654f49%3A0x6ea9eb169e1e98c5!2sGrace%20Sports!5e0!3m2!1sen!2sin!4v1789654199323!5m2!1sen!2sin';

const MAP_LINK = 'https://www.google.com/maps/place/Grace+Sports/@29.0224097,77.6797059,17z';

export function ContactSection() {
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <section className="section">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            Factory & export office
          </p>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Talk to Grace Sport
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
            Questions about a product, an academy setup or a bulk order? Our team in Meerut can help.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          <div className="space-y-3">
            <div className="surface flex items-start gap-4 p-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-white">Factory & office</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">{FACTORY_ADDRESS}</p>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-red-300 hover:text-red-200"
                >
                  Get directions
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="surface flex items-start gap-4 p-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-white">Phone</h2>
                <a
                  href="tel:+918791864565"
                  className="mt-1 block text-sm font-semibold text-slate-200 hover:text-white"
                >
                  {DISPLAY_PHONE}
                </a>
                <p className="mt-1 text-xs text-slate-500">Mon–Sat, 9:00 AM – 8:00 PM IST</p>
              </div>
            </div>

            <div className="surface flex items-start gap-4 p-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-bold text-white">Email</h2>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="mt-1 block text-sm font-semibold text-slate-200 hover:text-white"
                >
                  {OFFICIAL_EMAIL}
                </a>
                <p className="mt-1 text-xs text-slate-500">
                  For institutional tenders and purchase orders
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-xs text-slate-400">
              <Clock className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                Working hours: <strong className="text-slate-200">9:00 AM – 8:00 PM IST</strong>{' '}
                (Monday – Saturday)
              </span>
            </div>

            <a
              href={createGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              <MessageCircle className="h-4 w-4" />
              Chat with us on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-surface">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] p-4 sm:p-5">
              <div>
                <h2 className="text-base font-bold text-white">Visit the factory</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Table viewings and bulk academy pickups in Meerut.
                </p>
              </div>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-red-300 hover:text-red-200"
              >
                Open map
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="relative min-h-[360px] sm:min-h-[460px]">
              {mapLoaded ? (
                <iframe
                  src={MAP_EMBED}
                  title="Grace Sport location on Google Maps"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_65%)] p-6 text-center transition-colors hover:bg-white/[0.03]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-brand">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-white">Load interactive map</span>
                  <span className="max-w-xs text-xs leading-relaxed text-slate-500">
                    The map is loaded only when you ask for it, to keep this page fast.
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}