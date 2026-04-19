'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: 1,
    icon: '/icons/step-1.svg',
    title: 'Book Your Free Inspection',
    desc: 'Call us or fill out our online form to schedule a no-obligation inspection at a time that works for you.',
  },
  {
    num: 2,
    icon: '/icons/step-2.svg',
    title: 'Camera Inspection and Estimate',
    desc: 'We arrive on time, inspect your ductwork with a high-definition camera, and provide a transparent quote.',
  },
  {
    num: 3,
    icon: '/icons/step-3.svg',
    title: 'Professional Cleaning',
    desc: 'Our NADCA-certified technicians clean every register, trunk line, and return using commercial-grade equipment.',
  },
  {
    num: 4,
    icon: '/icons/step-4.svg',
    title: 'Review Your Results',
    desc: 'We show you before-and-after photos so you can see the difference with your own eyes.',
  },
];

export default function ProcessStepsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate SVG path stroke draw
      [pathRef.current, mobilePathRef.current].forEach((p) => {
        if (!p) return;
        const length = p.getTotalLength();
        gsap.set(p, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(p, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 60%',
            scrub: 1,
          },
        });
      });

      // Steps stagger pop-in
      stepsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          scale: 0.7,
          y: 30,
          duration: 0.7,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
          delay: i * 0.15,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="processsteps" ref={sectionRef} className="bg-surface py-10 md:py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary-light text-primary font-heading text-sm font-bold mb-4">
            05
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl uppercase text-text-primary">
            OUR{' '}
            <span className="relative inline-block">
              PROCESS
              <span
                className="absolute left-0 bottom-0 h-[4px] w-full bg-accent rounded-full"
                style={{ transform: 'translateY(4px)' }}
              />
            </span>
          </h2>
        </div>

        {/* Steps container */}
        <div className="relative">
          {/* Desktop SVG path */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
            viewBox="0 0 1000 200"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              ref={pathRef}
              d="M125 100 C 250 30, 350 170, 500 100 C 650 30, 750 170, 875 100"
              stroke="#22C55E"
              strokeOpacity="0.4"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          {/* Mobile SVG path */}
          <svg
            className="absolute left-1/2 top-0 h-full pointer-events-none md:hidden"
            style={{ transform: 'translateX(-50%)' }}
            width="40"
            viewBox="0 0 40 800"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              ref={mobilePathRef}
              d="M20 20 C 40 150, 0 250, 20 400 C 40 550, 0 650, 20 780"
              stroke="#22C55E"
              strokeOpacity="0.4"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((step, i) => (
              <div
                key={step.num}
                ref={(el) => { stepsRef.current[i] = el; }}
                className="flex flex-col items-center text-center group"
              >
                {/* Icon circle */}
                <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center mb-3">
                  <Image src={step.icon} alt={step.title} width={48} height={48} className="w-12 h-12" />
                </div>

                {/* Number badge */}
                <div className="w-[52px] h-[52px] rounded-full bg-accent flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ boxShadow: 'none' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 20px rgba(34,197,94,0.5)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
                >
                  <span className="font-heading font-extrabold text-white text-2xl">{step.num}</span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-lg text-text-primary mt-4">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-body font-normal text-sm text-text-secondary mt-2 max-w-[200px]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
