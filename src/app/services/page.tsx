import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/lib/data';
import { getServiceIcon } from '@/lib/images';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Air Duct Cleaning Services in Los Angeles, CA | Unique Air Duct',
  description:
    'Explore all air duct cleaning and HVAC services offered by Unique Air Duct in Los Angeles, CA. Residential and commercial duct cleaning, dryer vent cleaning, mold remediation, and air purification.',
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Services', url: '/services/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-14 md:py-24 lg:py-32"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-6xl uppercase text-white">
            Our Services
          </h1>
          <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">
            Professional air duct cleaning and HVAC services for Los Angeles homes and businesses
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => {
              const icon = getServiceIcon(svc.slug);
              return (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}/`}
                  className="group bg-white rounded-xl border border-border p-6 flex gap-5 items-start transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-md hover:border-secondary"
                >
                  {icon && (
                    <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary-light flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <img
                        src={icon}
                        alt={svc.name}
                        className="w-12 h-12 object-contain"
                      />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h2 className="font-heading font-bold text-lg text-text-primary mb-1 group-hover:text-primary transition-colors">
                      {svc.name}
                    </h2>
                    <p className="font-body text-[15px] text-text-secondary line-clamp-2">
                      {svc.short_description}
                    </p>
                    <span className="inline-block mt-3 font-body font-semibold text-sm text-primary">
                      Learn More &rarr;
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
