import { ChevronRight, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { BRAND_STATS } from '../data/testimonials';
import { createGeneralWhatsAppUrl, DISPLAY_PHONE } from '../lib/site';

interface HeroProps {
  onExploreCatalogue: () => void;
}

export function Hero({ onExploreCatalogue }: HeroProps) {
  return (
    <section className="border-b border-white/[0.06]">
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Table tennis equipment · Meerut, India
          </p>

          <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Table tennis equipment,{' '}
            <span className="text-brand">built to compete.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Grace Sport manufactures and supplies tables, balls, arena equipment, sportswear and
            accessories for academies, clubs and players across India.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" onClick={onExploreCatalogue} className="btn btn-primary min-h-12 px-6">
              Browse catalogue
              <ChevronRight className="h-4 w-4" />
            </button>
            <a
              href={createGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary min-h-12 px-6"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp us
            </a>
            <a
              href="tel:+918791864565"
              className="btn btn-quiet min-h-12 w-12 p-0"
              aria-label={`Call Grace Sport on ${DISPLAY_PHONE}`}
            >
              <PhoneCall className="h-5 w-5" />
            </a>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
            {BRAND_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs text-slate-500">{stat.label}</dt>
                <dd className="mt-0.5 text-lg font-bold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <figure>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <img
                src="/images/hero/hero-sarathkamal.webp"
                alt="Vardhan Mashi, founder of Grace Sport, with Indian table tennis player Sharath Kamal"
                width={1100}
                height={1105}
                fetchPriority="high"
                decoding="async"
                className="aspect-square w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-slate-400">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                Vardhan Mashi, founder of Grace Sport, with Indian table tennis champion Sharath
                Kamal.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}