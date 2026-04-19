'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BEFORE_IMG = '/images/before-residential-duct-cleaning.jpg';
const AFTER_IMG = '/images/after-residential-duct-cleaning.jpg';

export default function BeforeAfterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const afterLabelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.from('.ba-heading', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });

      // Pin + scrub wipe
      if (afterRef.current && containerRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            pin: containerRef.current,
          },
        });

        tl.fromTo(
          afterRef.current,
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', ease: 'none' }
        );

        tl.fromTo(
          afterLabelRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'none' },
          0.5
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="beforeafter"
      ref={sectionRef}
      className="relative bg-white"
      style={{ height: '150vh' }}
    >
      <div ref={containerRef} className="flex flex-col items-center justify-center min-h-screen px-4 sm:px-6">
        {/* Badge */}
        <div className="flex justify-center mb-4">
          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-primary-light text-primary font-heading font-bold text-xs">
            04
          </div>
        </div>

        {/* Heading */}
        <h2 className="ba-heading text-center font-heading font-extrabold text-5xl uppercase text-text-primary mb-10">
          SEE THE{' '}
          <span className="relative inline-block">
            RESULTS
            <span className="absolute left-0 -bottom-1 h-1 w-full rounded-full bg-accent" />
          </span>
        </h2>

        {/* Image container */}
        <div className="relative w-full max-w-4xl mx-auto aspect-video rounded-xl overflow-hidden">
          {/* Before image */}
          <div className="absolute inset-0">
            <Image
              src={BEFORE_IMG}
              alt="Before duct cleaning"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>

          {/* After image with clip-path wipe */}
          <div
            ref={afterRef}
            className="absolute inset-0"
            style={{ clipPath: 'inset(0 100% 0 0)' }}
          >
            <Image
              src={AFTER_IMG}
              alt="After duct cleaning"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>

          {/* Labels */}
          <span className="absolute top-4 left-4 rounded-full bg-surface-dark/80 px-4 py-1.5 font-heading font-bold text-sm uppercase text-white">
            Before
          </span>
          <span
            ref={afterLabelRef}
            className="absolute top-4 right-4 rounded-full bg-accent/90 px-4 py-1.5 font-heading font-bold text-sm uppercase text-white opacity-0"
          >
            After
          </span>
        </div>
      </div>
    </section>
  );
}
