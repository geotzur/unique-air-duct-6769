import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { services, areas, getServiceBySlug } from '@/lib/data';
import { getServiceImage, getServiceIcon } from '@/lib/images';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import { BreadcrumbJsonLd, FAQPageJsonLd, ServiceJsonLd } from '@/components/JsonLd';

const allSlugs = [
  'residential-duct-cleaning',
  'commercial-duct-cleaning',
  'dryer-vent-cleaning',
  'hvac-inspection',
  'mold-remediation-ducts',
  'air-purification-systems',
  'vent-and-register-cleaning',
  'furnace-cleaning',
  'sanitizing-deodorizing',
  'filter-replacement',
];

export function generateStaticParams() {
  return allSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: 'Service Not Found | Unique Air Duct' };
  }
  return {
    title: `${service.name} in Los Angeles, CA | Unique Air Duct`,
    description: `${service.short_description} Serving Los Angeles and surrounding areas. NADCA-certified technicians. Free estimates.`,
    openGraph: {
      title: `${service.name} in Los Angeles, CA | Unique Air Duct`,
      description: service.short_description,
      type: 'website',
    },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="font-heading text-2xl text-text-primary">Service not found.</p>
      </div>
    );
  }

  const serviceImage = getServiceImage(params.slug);
  const serviceIcon = getServiceIcon(params.slug);
  const featureMetrics = [
    { metric: `${service.features.length}+`, label: 'Key Features' },
    { metric: '100%', label: 'Satisfaction Rate' },
    { metric: '4.9', label: 'Star Rating' },
    { metric: 'Same Day', label: 'Service Available' },
  ];

  const areaNames = areas.map((a) => a.name);

  return (
    <>
      <ScrollProgressBar />
      <ServiceJsonLd
        name={service.name}
        description={service.short_description}
        areaServed={['Los Angeles', ...areaNames]}
      />
      <FAQPageJsonLd faqs={service.faq} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Services', url: '/services/' },
          { name: service.name, url: `/services/${params.slug}/` },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ minHeight: '50vh' }}>
        {serviceImage ? (
          <Image
            src={serviceImage}
            alt={service.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
            }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(19,11,38,0.85) 0%, rgba(19,11,38,0.4) 50%, rgba(19,11,38,0.2) 100%)',
          }}
        />
        <div className="relative z-10 flex flex-col justify-end min-h-[50vh] md:min-h-[60vh] px-4 sm:px-6 pb-12 pt-24 max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-4 font-body text-sm text-white/60">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services/" className="hover:text-white transition-colors">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">{service.name}</span>
          </nav>

          <h1
            className="font-heading font-black uppercase text-white"
            style={{ fontSize: 'clamp(40px, 6vw, 64px)' }}
          >
            {service.name}
          </h1>

          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-accent text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
            >
              Get Free Estimate
            </Link>
            <Link
              href="/services/"
              className="inline-flex items-center justify-center h-12 px-8 rounded-full border border-white/30 text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="relative">
            {serviceImage && (
              <div className="hidden md:block float-right ml-8 mb-6 w-[40%] rounded-xl overflow-hidden">
                <Image
                  src={serviceImage}
                  alt={service.name}
                  width={500}
                  height={350}
                  className="w-full h-auto object-cover rounded-xl"
                />
              </div>
            )}
            {service.full_description.map((p: string, i: number) => (
              <p
                key={i}
                className="font-body font-normal text-text-secondary leading-relaxed mb-6"
                style={{ fontSize: '17px' }}
              >
                {p}
              </p>
            ))}
            <div className="clear-both" />
          </div>
        </div>
      </section>

      {/* Features / Stats */}
      <section className="bg-surface py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featureMetrics.map((item, i) => (
              <div key={i} className="text-center">
                {serviceIcon && (
                  <div className="mx-auto mb-2 w-10 h-10 flex items-center justify-center opacity-60">
                    <img src={serviceIcon} alt="" className="w-8 h-8 object-contain" />
                  </div>
                )}
                <div className="font-heading font-black text-3xl md:text-4xl text-accent">
                  {item.metric}
                </div>
                <div className="mt-1 font-body text-sm text-text-secondary">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Features List */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-2xl md:text-3xl uppercase text-text-primary mb-8">
            What&apos;s Included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-2xl md:text-3xl uppercase text-text-primary mb-10">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.faq.map((item: { question: string; answer: string }, i: number) => (
              <div key={i} className="flex gap-4">
                <span className="font-heading font-black text-6xl text-primary/10 leading-none select-none">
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

      {/* Related Areas */}
      <section className="relative bg-surface-dark py-10 md:py-16 lg:py-20 overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-2xl md:text-3xl uppercase text-white mb-8">
            Available In These Areas
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {areas.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}/${params.slug}/`}
                className="bg-white/10 rounded-xl px-4 py-4 text-center transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
              >
                <span className="font-heading font-bold text-white text-sm">
                  {area.name}
                </span>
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
            Ready to Get Started?
          </h2>
          <p className="font-body text-lg text-white/80 mb-8">
            Contact us today for a free {service.name.toLowerCase()} estimate.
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
