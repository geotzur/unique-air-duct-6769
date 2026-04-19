'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'back.out(1.7)' } });

      tl.from(badgeRef.current, { opacity: 0, scale: 0.8, duration: 0.6 })
        .from(
          line1Ref.current?.querySelector('.hero-text') as Element,
          { yPercent: 100, duration: 0.8 },
          0.2
        )
        .from(
          line2Ref.current?.querySelector('.hero-text') as Element,
          { yPercent: 100, duration: 0.8 },
          0.4
        )
        .from(subRef.current, { opacity: 0, y: 20, duration: 0.6 }, 0.8)
        .from(ctaRef.current, { opacity: 0, scale: 0.9, duration: 0.6, ease: 'back.out(2)' }, 1.0)
        .from(trustRef.current, { opacity: 0, y: 16, duration: 0.5 }, 1.2);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center bg-surface-dark overflow-hidden"
    >
      {/* Radial gradient overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 80% 20%, rgba(126,34,206,0.30), transparent), radial-gradient(ellipse 50% 40% at 15% 85%, rgba(34,197,94,0.08), transparent)',
        }}
      />

      {/* Decorative SVG lines — hidden on mobile */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none hidden md:block animate-float-slow"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-50 400 Q 360 200, 720 450 T 1500 350"
          stroke="#22C55E"
          strokeOpacity="0.08"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M-100 600 Q 400 500, 800 650 T 1550 550"
          stroke="#22C55E"
          strokeOpacity="0.08"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <div ref={badgeRef} className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
          <span className="inline-block h-2 w-2 rounded-full bg-accent" />
          <span className="font-body text-sm font-medium text-white/80">
            Trusted by 1,200+ Los Angeles Homeowners
          </span>
        </div>

        {/* H1 */}
        <h1 className="flex flex-col items-center gap-0 leading-none">
          <div ref={line1Ref} className="overflow-hidden">
            <div
              className="hero-text font-heading font-black uppercase text-white"
              style={{ fontSize: 'clamp(36px, 7vw, 88px)' }}
            >
              YOUR HOME DESERVES
            </div>
          </div>
          <div ref={line2Ref} className="overflow-hidden">
            <div
              className="hero-text font-heading font-black uppercase"
              style={{ fontSize: 'clamp(36px, 7vw, 88px)' }}
            >
              <span className="text-accent">CLEANER</span>{' '}
              <span className="text-white">AIR</span>
            </div>
          </div>
        </h1>

        {/* Subheading */}
        <p
          ref={subRef}
          className="mt-6 mx-auto max-w-lg font-body font-medium text-lg text-white/75"
        >
          Professional air duct cleaning for healthier homes across Los Angeles.
          Breathe easier with certified technicians and proven results.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-white text-primary font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
          >
            Get Free Quote
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center h-14 px-10 rounded-full border border-white/30 text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
          >
            Our Services
          </Link>
        </div>

        {/* Trust strip */}
        <div
          ref={trustRef}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
        >
          {['Licensed & Insured', '4.9★ Google Rating', 'Same-Day Service'].map(
            (text) => (
              <div key={text} className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 text-accent flex-shrink-0"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-body text-sm text-white/80">{text}</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
