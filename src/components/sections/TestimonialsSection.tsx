'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Maria G.',
    location: 'Pasadena',
    text: 'I had no idea how much dust was hiding in our ducts until Unique Air Duct showed me the camera footage. The difference before and after was shocking. My allergies have improved so much since the cleaning!',
    side: 'left' as const,
  },
  {
    name: 'David K.',
    location: 'Downtown LA',
    text: 'We manage several commercial properties and trust Unique Air Duct for every building. Their team is professional, thorough, and always on schedule. Best vendor relationship we have.',
    side: 'right' as const,
  },
  {
    name: 'Jennifer T.',
    location: 'Burbank',
    text: 'Our dryer was taking two cycles to dry a single load. Turns out the vent was almost completely blocked. After the cleaning, everything runs in one cycle again. Wish I had called sooner!',
    side: 'left' as const,
  },
  {
    name: 'Chris and Alana R.',
    location: 'Silver Lake',
    text: 'After moving into our Silver Lake home, we wanted a fresh start. The technicians were courteous, wore booties, and left everything spotless. We noticed cleaner air within a day.',
    side: 'right' as const,
  },
  {
    name: 'Robert L.',
    location: 'Santa Monica',
    text: 'I called Unique Air Duct to install a UV purification system in our HVAC. They explained every option clearly and didn\'t push anything we didn\'t need. Honest and reliable.',
    side: 'left' as const,
  },
  {
    name: 'Priya S.',
    location: 'Encino',
    text: 'We have two big dogs and the fur buildup in the vents was terrible. The team removed so much debris I couldn\'t believe it. The house smells fresher and the air feels lighter.',
    side: 'right' as const,
  },
];

function Stars() {
  return (
    <span className="inline-flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

function BubbleCard({ t }: { t: typeof testimonials[0] }) {
  const isLeft = t.side === 'left';
  return (
    <div className={`${isLeft ? 'mr-auto' : 'ml-auto'} max-w-[85%]`}>
      <div
        className={`px-6 py-5 rounded-2xl transition-all duration-300 hover:shadow-brand-lg hover:-translate-y-0.5 ${
          isLeft
            ? 'bg-white rounded-tl-[4px]'
            : 'bg-primary-light rounded-tr-[4px]'
        }`}
      >
        <p className="font-body text-base text-text-primary leading-relaxed">
          &ldquo;{t.text}&rdquo;
        </p>
      </div>
      <div className={`mt-2 flex items-center gap-2 ${isLeft ? 'justify-start' : 'justify-end'}`}>
        <Stars />
        <span className="font-body text-sm font-medium text-white/80">
          {t.name}, {t.location}
        </span>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bubblesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const ctx = gsap.context(() => {
      bubblesRef.current.forEach((el, i) => {
        if (!el) return;
        const isLeft = testimonials[i].side === 'left';
        gsap.from(el, {
          opacity: 0,
          x: isLeft ? -60 : 60,
          duration: 0.7,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          },
          delay: i * 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section ref={sectionRef} className="bg-surface-dark py-10 md:py-16 lg:py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center justify-center h-8 w-8 rounded-full text-white font-heading text-sm font-bold mb-4"
            style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
          >
            06
          </span>
          <h2 className="font-heading font-black text-3xl md:text-4xl uppercase text-white">
            CLIENT{' '}
            <span className="relative inline-block">
              REVIEWS
              <span
                className="absolute left-0 bottom-0 h-[4px] w-full bg-accent rounded-full"
                style={{ transform: 'translateY(4px)' }}
              />
            </span>
          </h2>
        </div>

        {/* Desktop: stacked bubbles */}
        {!isMobile && (
          <div className="flex flex-col gap-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                ref={(el) => { bubblesRef.current[i] = el; }}
              >
                <BubbleCard t={t} />
              </div>
            ))}
          </div>
        )}

        {/* Mobile: Swiper carousel */}
        {isMobile && (
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            spaceBetween={16}
            className="testimonials-swiper"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="pb-10">
                  <BubbleCard t={t} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>
    </section>
  );
}
