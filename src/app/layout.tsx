import type { Metadata } from 'next';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import VioletSolidBar from '@/components/headers/VioletSolidBar';
import Footer from '@/components/Footer';
import FloatingCallButton from '@/components/FloatingCallButton';

export const metadata: Metadata = {
  title: {
    default: 'Unique Air Duct | Professional Air Duct Cleaning in Los Angeles, CA | Free Estimates',
    template: '%s | Unique Air Duct — Los Angeles, CA',
  },
  description:
    'Unique Air Duct provides professional air duct cleaning, dryer vent cleaning, HVAC inspection, mold remediation, and indoor air quality services across Los Angeles. NADCA-certified technicians. Free estimates. Call today.',
  keywords: [
    'air duct cleaning Los Angeles',
    'duct cleaning near me',
    'dryer vent cleaning Los Angeles',
    'HVAC cleaning Los Angeles',
    'air duct cleaning service',
    'residential duct cleaning LA',
    'commercial duct cleaning Los Angeles',
    'mold remediation ducts',
    'air purification system installation',
    'furnace cleaning Los Angeles',
    'vent cleaning service near me',
    'indoor air quality Los Angeles',
  ],
  openGraph: {
    title: 'Unique Air Duct | Professional Air Duct Cleaning in Los Angeles, CA',
    description:
      'NADCA-certified air duct cleaning, dryer vent cleaning, and HVAC services for Los Angeles homes and businesses. Free estimates.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Unique Air Duct',
    url: 'https://uniqueairduct.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'US-CA',
    'geo.placename': 'Los Angeles, California',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Unique Air Duct',
  description:
    'Professional air duct cleaning, dryer vent cleaning, and HVAC services in Los Angeles, CA.',
  url: 'https://uniqueairduct.com',
  telephone: '+15558412377',
  email: 'info@uniqueairduct.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5820 Wilshire Blvd, Suite 200',
    addressLocality: 'Los Angeles',
    addressRegion: 'CA',
    postalCode: '90036',
    addressCountry: 'US',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '16:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: 127,
    bestRating: '5',
    worstRating: '1',
  },
  areaServed: [
    { '@type': 'City', name: 'Los Angeles' },
    { '@type': 'City', name: 'Hollywood' },
    { '@type': 'City', name: 'Santa Monica' },
    { '@type': 'City', name: 'Burbank' },
    { '@type': 'City', name: 'Pasadena' },
    { '@type': 'City', name: 'Silver Lake' },
    { '@type': 'City', name: 'Glendale' },
    { '@type': 'City', name: 'Downtown Los Angeles' },
    { '@type': 'City', name: 'Encino' },
  ],
  image: 'https://uniqueairduct.com/logo.jpg',
  priceRange: '$$',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik:wght@700;800;900&family=Figtree:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SmoothScroll>
          <VioletSolidBar />
          <main>{children}</main>
          <Footer />
          <FloatingCallButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
