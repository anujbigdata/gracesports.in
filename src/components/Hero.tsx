import { Button, Glass } from 'glisse';
import { ChevronRight, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { BRAND_STATS } from '../data/testimonials';
import { createGeneralWhatsAppUrl, DISPLAY_PHONE } from '../lib/site';

interface HeroProps {
  onExploreCatalogue: () => void;
}

export function Hero({ onExploreCatalogue }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
        <div className="relative z-10">
          <p className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
            Table tennis equipment · Meerut, India
          </p>

          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.02] text-white sm:text-5xl lg:text-6xl xl:text-[4.35rem]">
            Table tennis equipment,{' '}
            <span className="brand-underline">built to compete.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Grace Sport manufactures and supplies tables, balls, arena equipment, sportswear and
            accessories for academies, clubs and players across India.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              variant="filled"
              tint="#e11d2e"
              onClick={onExploreCatalogue}
              className="glisse-cta font-semibold"
            >
              Browse catalogue
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Button>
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
              className="btn btn-secondary min-h-12 w-12 p-0"
              aria-label={`Call Grace Sport on ${DISPLAY_PHONE}`}
            >
              <PhoneCall className="h-5 w-5" />
            </a>
          </div>

          <Glass
            variant="regular"
            className="mt-10 rounded-2xl px-3 py-4 sm:px-5"
          >
            <dl className="grid grid-cols-2 gap-y-5 sm:grid-cols-4">
              {BRAND_STATS.map((stat) => (
                <div key={stat.label} className="hero-stat px-3 first:pl-0 sm:px-4 lg:px-3 xl:px-4">
                  <dt className="text-[11px] uppercase tracking-[0.13em] text-slate-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 text-lg font-bold text-white sm:text-xl lg:text-lg xl:text-xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Glass>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div
            className="absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_60%_20%,rgba(225,29,46,0.25),transparent_60%)] blur-2xl"
            aria-hidden="true"
          />

          <Glass variant="regular" className="hero-frame rounded-[2rem] p-2.5">
            <figure>
              <div className="overflow-hidden rounded-[1.6rem]">
                <img
                  src="/images/hero/hero-sarathkamal.webp"
                  alt="Vardhan Mashi, founder of Grace Sport, with Indian table tennis player Sharath Kamal"
                  width={1100}
                  height={1105}
                  fetchPriority="high"
                  decoding="async"
                  className="hero-image aspect-square w-full object-cover object-center"
                />
              </div>
              <figcaption className="flex items-start gap-2 px-2 pb-1.5 pt-3 text-sm leading-relaxed text-slate-300">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  Vardhan Mashi, founder of Grace Sport, with Indian table tennis champion Sharath
                  Kamal.
                </span>
              </figcaption>
            </figure>
          </Glass>

          <Glass
            variant="regular"
            data-glisse-refraction="off"
            className="hero-badge hidden rounded-full px-4 py-2 shadow-2xl sm:block"
          >
            <span className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              Factory-direct since 2021
            </span>
          </Glass>
        </div>
      </div>
    </section>
  );
}
