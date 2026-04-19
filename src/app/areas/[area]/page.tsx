import type { Metadata } from 'next';
import Link from 'next/link';
import { areas, services, getAreaBySlug } from '@/lib/data';
import { getServiceIcon } from '@/lib/images';
import { BreadcrumbJsonLd, LocalBusinessJsonLd } from '@/components/JsonLd';

const areaSlugs = [
  'hollywood',
  'santa-monica',
  'burbank',
  'pasadena',
  'silver-lake',
  'glendale',
  'downtown-los-angeles',
  'encino',
];

export function generateStaticParams() {
  return areaSlugs.map((area) => ({ area }));
}

export function generateMetadata({ params }: { params: { area: string } }): Metadata {
  const area = getAreaBySlug(params.area);
  if (!area) return { title: 'Area Not Found | Unique Air Duct' };
  return {
    title: `Air Duct Cleaning in ${area.name}, Los Angeles, CA | Unique Air Duct`,
    description: `Professional air duct cleaning services in ${area.name}, Los Angeles. ${area.description} NADCA-certified technicians. Free estimates.`,
    openGraph: {
      title: `Air Duct Cleaning in ${area.name} | Unique Air Duct`,
      description: area.description,
      type: 'website',
    },
  };
}

export default function AreaPage({ params }: { params: { area: string } }) {
  const area = getAreaBySlug(params.area);
  if (!area) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="font-heading text-2xl text-text-primary">Area not found.</p>
      </div>
    );
  }

  return (
    <>
      <LocalBusinessJsonLd
        name={`Unique Air Duct - ${area.name}`}
        description={area.description}
        areaServed={area.name}
        url={`https://uniqueairduct.com/areas/${area.slug}/`}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Areas', url: '/areas/' },
          { name: area.name, url: `/areas/${area.slug}/` },
        ]}
      />

      {/* Hero */}
      <section
        className="relative flex items-center justify-center"
        style={{
          minHeight: '220px',
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4 py-12 md:py-20 lg:py-24" style={{ minHeight: '280px' }}>
          <h1
            className="font-heading font-black uppercase text-white"
            style={{ fontSize: 'clamp(36px, 6vw, 72px)' }}
          >
            {area.name}
          </h1>
          <p className="mt-3 font-body text-lg text-white/70 max-w-xl mx-auto">
            Air Duct Cleaning Services in {area.name}
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center h-12 px-8 rounded-full bg-accent text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
          >
            Get Free Estimate
          </Link>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-2xl md:text-3xl uppercase text-text-primary mb-10">
            Services in {area.name}
          </h2>
          <div className="flex flex-col gap-4">
            {services.map((svc) => {
              const icon = getServiceIcon(svc.slug);
              return (
                <Link
                  key={svc.slug}
                  href={`/areas/${area.slug}/${svc.slug}/`}
                  className="group flex items-center gap-5 bg-white border border-border rounded-xl px-6 py-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-md hover:border-secondary"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
                    {icon ? (
                      <img src={icon} alt={svc.name} className="w-8 h-8 object-contain" />
                    ) : (
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading font-bold text-lg text-text-primary group-hover:text-primary transition-colors">
                      {svc.name}
                    </h3>
                    <p className="font-body text-sm text-text-secondary line-clamp-1">
                      {svc.short_description}
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-text-secondary flex-shrink-0 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Area Highlights */}
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-2xl md:text-3xl uppercase text-text-primary mb-8">
            Why {area.name} Homeowners Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {area.highlights.map((highlight: string, i: number) => (
              <div
                key={i}
                className="bg-white border border-border rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-md"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="font-body text-[15px] text-text-secondary leading-relaxed">
                  {highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-10 md:py-16 lg:py-20 text-center"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-3xl md:text-4xl uppercase text-white mb-4">
            Serving {area.name} with Pride
          </h2>
          <p className="font-body text-lg text-white/80 mb-8">
            Get a free inspection and estimate for your {area.name} home or business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-accent text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
          >
            Get My Free Estimate
          </Link>
        </div>
      </section>
    </>
  );
}
