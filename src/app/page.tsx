import HeroSection from '@/components/sections/HeroSection';
import StatsSection from '@/components/sections/StatsSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import BeforeAfterSection from '@/components/sections/BeforeAfterSection';
import ProcessStepsSection from '@/components/sections/ProcessStepsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import AreasSection from '@/components/sections/AreasSection';
import CTASection from '@/components/sections/CTASection';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export default function HomePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }]} />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <WhyUsSection />
      <BeforeAfterSection />
      <ProcessStepsSection />
      <TestimonialsSection />
      <FAQSection />
      <AreasSection />
      <CTASection />
    </>
  );
}
