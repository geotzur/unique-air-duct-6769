'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-primary py-12 md:py-20 lg:py-28 overflow-hidden">
      <Image
        src="/images/cta-background.jpg"
        alt=""
        fill
        className="object-cover opacity-20"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, rgba(126,34,206,0.92) 0%, rgba(88,28,135,0.95) 100%)',
        }}
      />

      <div ref={contentRef} className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-heading font-black text-3xl md:text-5xl uppercase text-white mb-4">
          Ready to Breathe Cleaner Air?
        </h2>
        <p className="font-body text-lg text-white/80 mb-8 max-w-xl mx-auto">
          Contact Unique Air Duct today for a free, no-obligation inspection and estimate. See the difference clean ducts make.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-accent text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105 animate-cta-pulse"
        >
          Get My Free Estimate
        </Link>
      </div>
    </section>
  );
}
