export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `https://uniqueairduct.com${item.url}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function FAQPageJsonLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function LocalBusinessJsonLd({
  name = 'Unique Air Duct',
  description,
  areaServed,
  url = 'https://uniqueairduct.com',
}: {
  name?: string;
  description?: string;
  areaServed?: string | string[];
  url?: string;
}) {
  const areas = Array.isArray(areaServed)
    ? areaServed.map((a) => ({ '@type': 'City', name: a }))
    : areaServed
      ? [{ '@type': 'City', name: areaServed }]
      : [{ '@type': 'City', name: 'Los Angeles' }];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name,
    description:
      description ||
      'Professional air duct cleaning, dryer vent cleaning, and HVAC services in Los Angeles, CA.',
    url,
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
    image: 'https://uniqueairduct.com/logo.jpg',
    priceRange: '$$',
    areaServed: areas,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  areaServed,
}: {
  name: string;
  description: string;
  areaServed?: string | string[];
}) {
  const areas = Array.isArray(areaServed)
    ? areaServed.map((a) => ({ '@type': 'City', name: a }))
    : areaServed
      ? [{ '@type': 'City', name: areaServed }]
      : [{ '@type': 'City', name: 'Los Angeles' }];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Unique Air Duct',
      telephone: '+15558412377',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5820 Wilshire Blvd, Suite 200',
        addressLocality: 'Los Angeles',
        addressRegion: 'CA',
        postalCode: '90036',
        addressCountry: 'US',
      },
    },
    areaServed: areas,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function ArticleJsonLd({
  headline,
  description,
  datePublished,
}: {
  headline: string;
  description: string;
  datePublished?: string;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    datePublished: datePublished || '2025-01-01',
    author: {
      '@type': 'Organization',
      name: 'Unique Air Duct',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Unique Air Duct',
      url: 'https://uniqueairduct.com',
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
