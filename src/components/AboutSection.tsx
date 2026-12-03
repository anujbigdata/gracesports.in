import { Award, Compass, HeartHandshake, MessageCircle, Quote, ShieldCheck, Target } from 'lucide-react';
import { createGeneralWhatsAppUrl } from '../lib/site';

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Made for the game',
    text: 'Equipment designed with players, coaches and academies in mind — not just for a catalogue photo.',
  },
  {
    icon: Target,
    title: 'Built to last',
    text: 'Durable materials, consistent finishing and factory inspection on every production batch.',
  },
  {
    icon: Compass,
    title: 'Accessible by design',
    text: 'Fair pricing, bulk support and direct supply that keep grassroots sport within reach.',
  },
];

export function AboutSection() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="eyebrow">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Our story · Established 2021
          </p>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            Built in Meerut, played across India
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Grace Sport manufactures and supplies table tennis equipment for the players, coaches and
            academies that keep the sport growing.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
          <figure>
            <div className="glass-panel p-2">
              <img
                src="/images/about gs/Vardhan Mashi.webp"
                alt="Vardhan Mashi, founder of Grace Sport, with Sharath Kamal"
                width={760}
                height={952}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-[1.35rem] object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-400">
              Founder Vardhan Mashi with Indian table tennis champion Sharath Kamal at WTT Star
              Contender Chennai 2025.
            </figcaption>
          </figure>

          <div>
            <p className="eyebrow">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Founder & director
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Vardhan Mashi</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Grace Sport was founded in 2021 in Meerut, Uttar Pradesh, and is led by founder-director
              Vardhan Mashi. The goal was straightforward: make competition-grade table tennis
              equipment accessible to grassroots players, schools and academies.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Many young athletes train with tight budgets. Grace Sport manufactures equipment that
              meets tournament standards at prices clubs can realistically afford, without
              compromising on durability or finish.
            </p>

            <blockquote className="mt-6 overflow-hidden rounded-2xl border border-brand/25 bg-gradient-to-br from-brand/[0.14] via-brand/[0.05] to-white/[0.02] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
              <Quote className="h-5 w-5 text-brand/70" aria-hidden="true" />
              <p className="mt-2 text-base italic leading-relaxed text-slate-200">
                “If you plan for a year, sow rice. If you plan for a decade, plant trees. If you plan
                for a lifetime of fitness, educate people through sports.”
              </p>
              <footer className="mt-3 text-sm font-semibold text-red-300">
                — Vardhan Mashi, Founder & CEO
              </footer>
            </blockquote>

            <a
              href={createGeneralWhatsAppUrl(
                'Hello Vardhan, I would like to discuss an academy equipment requirement.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6"
            >
              <MessageCircle className="h-4 w-4" />
              Speak to our team
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {VALUES.map((value) => (
            <div key={value.title} className="surface p-5 sm:p-6">
              <span className="glass-inset flex h-10 w-10 items-center justify-center rounded-full text-brand">
                <value.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{value.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-10 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="glass-panel p-2">
            <img
              src="/images/about gs/vd-1.webp"
              alt="Grace Sport team at the 36th Chandigarh State Table Tennis Championships 2025"
              width={1000}
              height={561}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full rounded-[1.35rem] object-cover"
            />
          </div>
          <div>
            <p className="eyebrow">Our vision</p>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
              Make good equipment normal, not exceptional
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              We want a society where sport and fitness are part of everyday life. That means giving
              players of every age and background access to reliable equipment at a fair price.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Grace Sport works with academies, schools and distributors across India to make that
              happen — through consistent quality, direct supply and support for grassroots
              tournaments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}