import type { Metadata } from 'next';
import Link from 'next/link';
import { services, areas, getServiceBySlug, getAreaBySlug, testimonials, company } from '@/lib/data';
import { getServiceIcon } from '@/lib/images';
import { BreadcrumbJsonLd, ServiceJsonLd, FAQPageJsonLd } from '@/components/JsonLd';

const areaNames: Record<string, string> = {
  'hollywood': 'Hollywood',
  'santa-monica': 'Santa Monica',
  'burbank': 'Burbank',
  'pasadena': 'Pasadena',
  'silver-lake': 'Silver Lake',
  'glendale': 'Glendale',
  'downtown-los-angeles': 'Downtown Los Angeles',
  'encino': 'Encino',
};

export function generateStaticParams() {
  const params: { area: string; service: string }[] = [];
  const areaSlugs = ['hollywood', 'santa-monica', 'burbank', 'pasadena', 'silver-lake', 'glendale', 'downtown-los-angeles', 'encino'];
  const serviceSlugs = [
    'residential-duct-cleaning', 'commercial-duct-cleaning', 'dryer-vent-cleaning',
    'hvac-inspection', 'mold-remediation-ducts', 'air-purification-systems',
    'vent-and-register-cleaning', 'furnace-cleaning', 'sanitizing-deodorizing', 'filter-replacement',
  ];
  for (const area of areaSlugs) {
    for (const service of serviceSlugs) {
      params.push({ area, service });
    }
  }
  return params;
}

export function generateMetadata({ params }: { params: { area: string; service: string } }): Metadata {
  const service = getServiceBySlug(params.service);
  const areaName = areaNames[params.area] || params.area;
  if (!service) return { title: 'Not Found | Unique Air Duct' };
  return {
    title: `${service.name} in ${areaName}, Los Angeles, CA | Unique Air Duct`,
    description: `Professional ${service.name.toLowerCase()} services in ${areaName}, Los Angeles, CA. ${service.short_description} NADCA-certified. Free estimates.`,
    openGraph: {
      title: `${service.name} in ${areaName} | Unique Air Duct`,
      description: `Professional ${service.name.toLowerCase()} in ${areaName}, Los Angeles.`,
      type: 'website',
    },
  };
}

export default function AreaServicePage({ params }: { params: { area: string; service: string } }) {
  const service = getServiceBySlug(params.service);
  const area = getAreaBySlug(params.area);
  const areaName = areaNames[params.area] || params.area;

  if (!service || !area) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="font-heading text-2xl text-text-primary">Page not found.</p>
      </div>
    );
  }

  const serviceIcon = getServiceIcon(params.service);

  // Find a matching testimonial for this area or service
  const matchingTestimonial = testimonials.find(
    (t) => t.location.toLowerCase().includes(area.name.toLowerCase()) || t.service.toLowerCase() === service.name.toLowerCase()
  );

  const localStats = [
    { value: '10+', label: 'Years Serving LA' },
    { value: '4.9', label: 'Star Rating' },
    { value: '100%', label: 'Satisfaction' },
  ];

  const otherServices = services.filter((s) => s.slug !== params.service).slice(0, 6);

  return (
    <>
      <ServiceJsonLd
        name={`${service.name} in ${areaName}`}
        description={service.short_description}
        areaServed={areaName}
      />
      <FAQPageJsonLd faqs={service.faq} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Areas', url: '/areas/' },
          { name: areaName, url: `/areas/${params.area}/` },
          { name: service.name, url: `/areas/${params.area}/${params.service}/` },
        ]}
      />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          minHeight: '200px',
          background: 'linear-gradient(135deg, #7E22CE 0%, #130B26 100%)',
        }}
      >
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-16 lg:py-20">
          <h1
            className="font-heading font-black uppercase flex flex-wrap items-center gap-x-3"
            style={{ fontSize: 'clamp(32px, 5vw, 52px)' }}
          >
            {serviceIcon && (
              <img src={serviceIcon} alt="" className="w-9 h-9 inline-block" />
            )}
            <span className="text-white">{service.name}</span>{' '}
            <span className="text-white/70">in</span>{' '}
            <span className="text-accent">{areaName}</span>
          </h1>

          {/* Info bar */}
          <div className="mt-6 flex flex-wrap items-center gap-4 font-body text-sm text-white/60">
            <span>{company.phone}</span>
            <span className="hidden sm:inline">|</span>
            <span>5820 Wilshire Blvd, Suite 200, Los Angeles, CA 90036</span>
          </div>
        </div>
      </section>

      {/* Local Content Block */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-primary-light rounded-xl p-8 mb-12">
            <h2 className="font-heading font-black text-xl md:text-2xl uppercase text-text-primary mb-4">
              Why {areaName} Trusts Us
            </h2>
            {matchingTestimonial && (
              <blockquote className="border-l-4 border-accent pl-4 mb-6">
                <p className="font-body text-[15px] text-text-secondary leading-relaxed italic">
                  &ldquo;{matchingTestimonial.text}&rdquo;
                </p>
                <footer className="mt-2 font-body text-sm text-text-secondary font-medium">
                  &mdash; {matchingTestimonial.author}, {matchingTestimonial.location}
                </footer>
              </blockquote>
            )}
            {!matchingTestimonial && (
              <p className="font-body text-[15px] text-text-secondary leading-relaxed mb-6">
                Residents throughout {areaName} trust Unique Air Duct for professional air duct cleaning and HVAC services. Our team understands the unique challenges of {areaName} homes and delivers results you can see and feel.
              </p>
            )}
            <div className="grid grid-cols-3 gap-4">
              {localStats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-heading font-black text-2xl text-accent">{stat.value}</div>
                  <div className="font-body text-xs text-text-secondary">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Service Content */}
          <div>
            {service.full_description.map((p: string, i: number) => {
              // Localize by mentioning area name
              const localizedP = i === 0
                ? p.replace('Los Angeles', `${areaName} and the greater Los Angeles area`)
                : p;
              return (
                <p
                  key={i}
                  className="font-body font-normal text-text-secondary leading-relaxed mb-6"
                  style={{ fontSize: '17px' }}
                >
                  {localizedP}
                </p>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="bg-surface py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-xl md:text-2xl uppercase text-text-primary mb-6">
            What&apos;s Included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {service.features.map((feature: string, i: number) => (
              <div key={i} className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-body text-[15px] text-text-secondary">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-xl md:text-2xl uppercase text-text-primary mb-8">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.faq.map((item: { question: string; answer: string }, i: number) => (
              <div key={i} className="flex gap-4">
                <span className="font-heading font-black text-5xl text-primary/10 leading-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-base text-text-primary mb-2">
                    {item.question}
                  </h3>
                  <p className="font-body text-[15px] text-text-secondary leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-xl md:text-2xl uppercase text-text-primary mb-8">
            More Services in {areaName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {otherServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/areas/${params.area}/${svc.slug}/`}
                className="bg-white border border-border rounded-xl px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-md hover:border-secondary"
              >
                <h3 className="font-heading font-bold text-sm text-text-primary hover:text-primary transition-colors">
                  {svc.name}
                </h3>
              </Link>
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
            {service.name} in {areaName}
          </h2>
          <p className="font-body text-lg text-white/80 mb-8">
            Contact us today for a free estimate. Trusted by your {areaName} neighbors.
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
