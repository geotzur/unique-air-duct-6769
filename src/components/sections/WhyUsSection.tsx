'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const bars = [
  {
    metric: '20 min',
    title: 'Before-and-After Camera Proof',
    description:
      'We start every job with a full camera inspection of your ductwork so you can see exactly what we find — and what it looks like after. No guessing, just proof.',
  },
  {
    metric: '100%',
    title: 'NADCA-Certified Technicians Only',
    description:
      'Every technician on our team holds active NADCA certification. That means industry-leading standards on every single job, guaranteed.',
  },
  {
    metric: 'Every',
    title: 'We Clean Every Register, Not Just the Easy Ones',
    description:
      'Unlike cut-rate competitors, we clean every single vent and register in your home — including the hard-to-reach ones behind furniture and in tight spaces.',
  },
  {
    metric: 'Same Day',
    title: 'Your Air Quality Report, Emailed Same Day',
    description:
      'You will receive a detailed air quality report with before-and-after photos emailed to you the same day. Complete transparency, zero waiting.',
  },
];

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });

      const barEls = barsRef.current?.querySelectorAll('.why-bar');
      if (barEls) {
        gsap.from(barEls, {
          opacity: 0,
          x: -40,
          duration: 0.6,
          stagger: 0.12,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: barsRef.current, start: 'top 80%', once: true },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="whyus" ref={sectionRef} className="bg-surface-dark py-10 md:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Badge */}
        <div className="flex justify-center mb-4">
          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-white/12 text-white font-heading font-bold text-xs">
            03
          </div>
        </div>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="text-center font-heading font-extrabold text-[44px] uppercase text-white mb-12"
        >
          WHY{' '}
          <span className="relative inline-block">
            TRUST
            <span className="absolute left-0 -bottom-1 h-1 w-full rounded-full bg-accent" />
          </span>{' '}
          US
        </h2>

        {/* Bars */}
        <div ref={barsRef} className="flex flex-col divide-y divide-white/10">
          {bars.map((bar) => (
            <div
              key={bar.title}
              className="why-bar group flex flex-col md:flex-row py-6 transition-all duration-300 hover:translate-x-2 hover:bg-primary/5 border-l-4 border-transparent hover:border-accent pl-4 -ml-4 rounded-r-md"
            >
              <div className="flex-shrink-0 md:min-w-[160px] mb-2 md:mb-0">
                <span className="font-heading font-black text-[56px] leading-none text-accent">
                  {bar.metric}
                </span>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-heading font-bold text-xl text-white mb-1">
                  {bar.title}
                </h3>
                <p className="font-body text-[15px] text-white/70">
                  {bar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
