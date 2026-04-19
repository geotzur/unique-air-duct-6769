'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'How long does air duct cleaning take?',
    answer:
      'Most residential duct cleanings take two to four hours, depending on the size of your home and the condition of your ductwork. We give you a time estimate before we begin.',
  },
  {
    question: 'How often should I have my ducts cleaned?',
    answer:
      'We recommend every three to five years for most homes. If you have pets, allergies, or live near a busy road in Los Angeles, every two to three years is better.',
  },
  {
    question: 'Is duct cleaning messy?',
    answer:
      'Not at all. Our negative air machine creates suction that pulls contaminants away from your living spaces. We seal vents during the process and use HEPA filtration to capture particles.',
  },
  {
    question: 'Do you offer free estimates?',
    answer:
      'Yes. We provide a free camera inspection and written estimate with no obligation. You see exactly what is inside your ducts before deciding.',
  },
  {
    question: 'Are your technicians certified?',
    answer:
      'Every technician on our team holds an active NADCA certification, the highest standard in the air duct cleaning industry.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We serve all of Los Angeles and surrounding communities including Hollywood, Santa Monica, Burbank, Pasadena, Silver Lake, Glendale, Downtown LA, and Encino.',
  },
];

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          delay: i * 0.06,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="bg-white py-10 md:py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-primary-light text-primary font-heading text-sm font-bold mb-4">
            07
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl uppercase text-text-primary">
            FREQUENTLY{' '}
            <span className="relative inline-block">
              ASKED
              <span
                className="absolute left-0 bottom-0 h-[4px] w-full bg-accent rounded-full"
                style={{ transform: 'translateY(4px)' }}
              />
            </span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                ref={(el) => { itemsRef.current[i] = el; }}
                className="rounded-xl border border-border bg-surface overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-heading font-bold text-base text-text-primary pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: isOpen ? '200px' : '0px' }}
                >
                  <p className="px-6 pb-5 font-body text-[15px] text-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
