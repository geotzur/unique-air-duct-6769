'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const areaImages: Record<string, string | null> = {
  hollywood: '/images/area-hollywood.jpg',
  'santa-monica': '/images/area-santa-monica.jpg',
  burbank: '/images/area-burbank.jpg',
  pasadena: '/images/area-pasadena.jpg',
  'silver-lake': '/images/area-silver-lake.jpg',
  glendale: null,
  'downtown-los-angeles': null,
  encino: null,
};

const areas = [
  { slug: 'hollywood', name: 'Hollywood' },
  { slug: 'santa-monica', name: 'Santa Monica' },
  { slug: 'burbank', name: 'Burbank' },
  { slug: 'pasadena', name: 'Pasadena' },
  { slug: 'silver-lake', name: 'Silver Lake' },
  { slug: 'glendale', name: 'Glendale' },
  { slug: 'downtown-los-angeles', name: 'Downtown Los Angeles' },
  { slug: 'encino', name: 'Encino' },
];

export default function AreasSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardsRef.current?.querySelectorAll('.area-card');
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 30,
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary-light text-primary font-heading text-sm font-bold mb-4">
            08
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl uppercase text-text-primary">
            AREAS WE{' '}
            <span className="relative inline-block">
              SERVE
              <span
                className="absolute left-0 bottom-0 h-[4px] w-full bg-accent rounded-full"
                style={{ transform: 'translateY(4px)' }}
              />
            </span>
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {areas.map((area) => {
            const img = areaImages[area.slug];
            return (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}/`}
                className="area-card group relative rounded-xl overflow-hidden bg-white border border-border h-40 flex items-end transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-md"
              >
                {img ? (
                  <Image
                    src={img}
                    alt={area.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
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
                    background: 'linear-gradient(to top, rgba(19,11,38,0.7) 0%, transparent 60%)',
                  }}
                />
                <div className="relative z-10 p-4">
                  <h3 className="font-heading font-bold text-white text-lg">
                    {area.name}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
