'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, string> = {
  'air-purification-systems': '/icons/service-air-purification-systems.svg',
  'commercial-duct-cleaning': '/icons/service-commercial-duct-cleaning.svg',
  'dryer-vent-cleaning': '/icons/service-dryer-vent-cleaning.svg',
  'furnace-cleaning': '/icons/service-furnace-cleaning.svg',
  'hvac-inspection': '/icons/service-hvac-inspection.svg',
  'mold-remediation-ducts': '/icons/service-mold-remediation-ducts.svg',
  'residential-duct-cleaning': '/icons/service-residential-duct-cleaning.svg',
  'vent-and-register-cleaning': '/icons/service-vent-and-register-cleaning.svg',
};

const services = [
  { slug: 'residential-duct-cleaning', title: 'Residential Duct Cleaning', description: 'Complete home air duct cleaning to remove dust, allergens, and contaminants for a healthier living environment.' },
  { slug: 'commercial-duct-cleaning', title: 'Commercial Duct Cleaning', description: 'Professional-grade duct cleaning for offices, retail spaces, and commercial properties across Los Angeles.' },
  { slug: 'dryer-vent-cleaning', title: 'Dryer Vent Cleaning', description: 'Prevent fire hazards and improve dryer efficiency with thorough vent cleaning and inspection services.' },
  { slug: 'hvac-inspection', title: 'HVAC System Inspection', description: 'Comprehensive HVAC inspections to ensure your heating and cooling system runs safely and efficiently.' },
  { slug: 'mold-remediation-ducts', title: 'Duct Mold Remediation', description: 'Safe and effective removal of mold growth inside your ductwork using EPA-approved treatments.' },
  { slug: 'air-purification-systems', title: 'Air Purification System Installation', description: 'Whole-home air purification solutions that eliminate airborne pollutants and improve indoor air quality.' },
  { slug: 'vent-and-register-cleaning', title: 'Vent and Register Cleaning', description: 'Deep cleaning of every vent and register in your home for improved airflow and cleanliness.' },
  { slug: 'furnace-cleaning', title: 'Furnace and Blower Cleaning', description: 'Thorough furnace and blower unit cleaning to maximize efficiency and extend equipment lifespan.' },
  { slug: 'sanitizing-deodorizing', title: 'Duct Sanitizing and Deodorizing', description: 'Eliminate bacteria, odors, and allergens with professional duct sanitizing and deodorizing treatments.' },
  { slug: 'filter-replacement', title: 'Air Filter Replacement and Upgrade', description: 'Premium air filter replacement and upgrades to HEPA-grade filtration for superior air quality.' },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(badgeRef.current, {
        scale: 0,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      });

      gsap.from(headingRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });

      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 40,
          duration: 0.6,
          stagger: 0.08,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', once: true },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-surface py-10 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Badge */}
        <div className="flex justify-center mb-4">
          <div
            ref={badgeRef}
            className="flex items-center justify-center w-7 h-7 rounded-full bg-primary-light text-primary font-heading font-bold text-xs"
          >
            02
          </div>
        </div>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="text-center font-heading font-extrabold text-5xl uppercase text-text-primary mb-12"
        >
          OUR{' '}
          <span className="relative inline-block">
            SERVICES
            <span
              className="absolute left-0 -bottom-1 h-1 w-full rounded-full bg-accent"
              style={{ transform: 'scaleX(1)', transformOrigin: 'left' }}
            />
          </span>
        </h2>

        {/* Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((svc) => {
            const iconSrc = iconMap[svc.slug];
            return (
              <div
                key={svc.slug}
                className="service-card group bg-white rounded-xl border border-border py-8 px-6 text-center transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:border-secondary"
                style={{
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                {iconSrc && (
                  <div className="mx-auto mb-5 flex items-center justify-center w-24 h-24 rounded-full bg-primary-light transition-transform duration-300 group-hover:scale-[1.08]">
                    <img
                      src={iconSrc}
                      alt={svc.title}
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                )}

                <h3 className="font-heading font-bold text-xl uppercase text-text-primary mb-2">
                  {svc.title}
                </h3>

                <p className="font-body text-[15px] text-text-secondary line-clamp-3 mb-4">
                  {svc.description}
                </p>

                <Link
                  href={`/services/${svc.slug}/`}
                  className="inline-block font-body font-semibold text-sm text-primary transition-colors hover:text-primary-dark"
                >
                  Learn More &rarr;
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
