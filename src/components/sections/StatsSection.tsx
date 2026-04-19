'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '10+', numericEnd: 10, suffix: '+', label: 'Years in Los Angeles' },
  { value: '3,500+', numericEnd: 3500, suffix: '+', label: 'Homes Cleaned' },
  { value: '4.9', numericEnd: 4.9, suffix: '', label: 'Star Rating' },
  { value: '100%', numericEnd: 100, suffix: '%', label: 'Satisfaction Guarantee' },
];

function formatNumber(n: number, suffix: string, isDecimal: boolean): string {
  if (isDecimal) return n.toFixed(1) + suffix;
  const rounded = Math.round(n);
  if (rounded >= 1000) {
    return rounded.toLocaleString('en-US') + suffix;
  }
  return rounded + suffix;
}

export default function StatsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const el = numberRefs.current[i];
        if (!el) return;

        const isDecimal = stat.value.includes('.');
        const obj = { val: 0 };

        gsap.to(obj, {
          val: stat.numericEnd,
          duration: 1.6,
          ease: 'back.out(1.4)',
          delay: i * 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = formatNumber(obj.val, stat.suffix, isDecimal);
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="statsbar" ref={containerRef} className="relative z-10 -mt-[60px] px-4">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white shadow-brand-lg">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center py-6 px-8 text-center"
            >
              <span
                ref={(el) => { numberRefs.current[i] = el; }}
                className="font-heading font-extrabold text-4xl md:text-5xl text-accent"
              >
                0
              </span>
              <span className="mt-2 font-body font-medium text-sm text-text-secondary">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
