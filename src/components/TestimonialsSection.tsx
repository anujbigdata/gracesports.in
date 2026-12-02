import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';

export function TestimonialsSection() {
  const testimonials = TESTIMONIALS.slice(0, 6);

  return (
    <section className="section">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow">
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            Coach reviews
          </p>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Trusted by academies across India
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            Feedback from coaches and academy owners who use Grace Sport equipment every day.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.id} className="surface flex flex-col p-5 sm:p-6">
              <Quote className="h-5 w-5 text-brand/70" aria-hidden="true" />

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                “{testimonial.content}”
              </blockquote>

              <figcaption className="mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-4">
                <img
                  src={testimonial.avatar}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">
                    {testimonial.name}
                  </div>
                  <div className="truncate text-xs text-slate-500">
                    {testimonial.role} · {testimonial.academy}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}