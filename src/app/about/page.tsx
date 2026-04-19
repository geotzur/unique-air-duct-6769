import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { aboutContent, company } from '@/lib/data';
import { getAboutImage } from '@/lib/images';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: "About Unique Air Duct | Los Angeles's Trusted Air Duct Cleaning Experts",
  description: `Learn about Unique Air Duct, serving Los Angeles since ${company.year_established}. NADCA-certified technicians providing professional air duct cleaning, dryer vent cleaning, and HVAC services.`,
};

export default function AboutPage() {
  const aboutImage = getAboutImage();

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'About', url: '/about/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-14 md:py-24 lg:py-32"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-6xl uppercase text-white">
            About Unique Air Duct
          </h1>
          <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">
            Proudly serving Los Angeles since {company.year_established}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {aboutContent.paragraphs.map((p: string, i: number) => (
            <p
              key={i}
              className="font-body font-normal text-text-secondary leading-relaxed mb-6"
              style={{ fontSize: '17px' }}
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* About Image */}
      {aboutImage && (
        <section className="bg-white pb-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src={aboutImage}
                alt="The Unique Air Duct team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 1024px"
              />
            </div>
          </div>
        </section>
      )}

      {/* Values */}
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-center font-heading font-black text-3xl md:text-4xl uppercase text-text-primary mb-12">
            Our{' '}
            <span className="relative inline-block">
              Values
              <span
                className="absolute left-0 bottom-0 h-[4px] w-full bg-accent rounded-full"
                style={{ transform: 'translateY(4px)' }}
              />
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aboutContent.values.map((value: { title: string; description: string }, i: number) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-md"
              >
                <h3 className="font-heading font-bold text-lg text-text-primary mb-2">
                  {value.title}
                </h3>
                <p className="font-body text-[15px] text-text-secondary leading-relaxed">
                  {value.description}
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
            Ready to Work With Us?
          </h2>
          <p className="font-body text-lg text-white/80 mb-8">
            Get a free inspection and estimate. See why thousands of LA homeowners trust Unique Air Duct.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-accent text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
          >
            Get Free Estimate
          </Link>
        </div>
      </section>
    </>
  );
}
