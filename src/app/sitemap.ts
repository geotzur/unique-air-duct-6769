import { MetadataRoute } from 'next';

const BASE_URL = 'https://uniqueairduct.com';

const serviceSlugs = [
  'residential-duct-cleaning',
  'commercial-duct-cleaning',
  'dryer-vent-cleaning',
  'hvac-inspection',
  'mold-remediation-ducts',
  'air-purification-systems',
  'vent-and-register-cleaning',
  'furnace-cleaning',
  'sanitizing-deodorizing',
  'filter-replacement',
];

const areaSlugs = [
  'hollywood',
  'santa-monica',
  'burbank',
  'pasadena',
  'silver-lake',
  'glendale',
  'downtown-los-angeles',
  'encino',
];

const blogSlugs = [
  'signs-your-air-ducts-need-cleaning-los-angeles',
  'dryer-vent-fire-prevention-california',
  'improve-indoor-air-quality-los-angeles',
  'preparing-hvac-for-summer-los-angeles',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/about/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/services/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/areas/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/blog/`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/contact/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/testimonials/`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/privacy-policy/`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/sitemap-page/`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${BASE_URL}/services/${slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const areaPages: MetadataRoute.Sitemap = areaSlugs.map((slug) => ({
    url: `${BASE_URL}/areas/${slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const areaServicePages: MetadataRoute.Sitemap = [];
  for (const area of areaSlugs) {
    for (const service of serviceSlugs) {
      areaServicePages.push({
        url: `${BASE_URL}/areas/${area}/${service}/`,
        lastModified: now,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      });
    }
  }

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...servicePages, ...areaPages, ...areaServicePages, ...blogPages];
}
