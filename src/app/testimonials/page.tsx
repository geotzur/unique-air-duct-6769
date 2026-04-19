import type { Metadata } from 'next';
import { testimonials } from '@/lib/data';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Customer Reviews | Unique Air Duct Los Angeles',
  description: 'Read what Los Angeles homeowners and businesses say about Unique Air Duct cleaning services. 4.9-star rated. 127+ verified reviews.',
};

function Stars() {
  return (
    <span className="inline-flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Testimonials', url: '/testimonials/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-14 md:py-24 lg:py-32"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-6xl uppercase text-white">
            Client Reviews
          </h1>
          <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">
            Hear from Los Angeles homeowners and businesses who trust Unique Air Duct
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface-dark py-10 md:py-16 lg:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col gap-5">
            {testimonials.map((t, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={i} className={`${isLeft ? 'mr-auto' : 'ml-auto'} max-w-[85%]`}>
                  <div
                    className={`px-6 py-5 rounded-2xl ${
                      isLeft
                        ? 'bg-white rounded-tl-[4px]'
                        : 'bg-primary-light rounded-tr-[4px]'
                    }`}
                  >
                    <p className="font-body text-base text-text-primary leading-relaxed">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <p className="mt-2 font-body text-xs text-text-secondary">
                      Service: {t.service}
                    </p>
                  </div>
                  <div className={`mt-2 flex items-center gap-2 ${isLeft ? 'justify-start' : 'justify-end'}`}>
                    <Stars />
                    <span className="font-body text-sm font-medium text-white/80">
                      {t.author}, {t.location}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
