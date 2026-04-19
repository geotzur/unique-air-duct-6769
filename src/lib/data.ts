import contentData from '../../content.json';

export const content = contentData;
export const company = contentData.company;
export const services = contentData.services;
export const areas = contentData.areas;
export const testimonials = contentData.testimonials;
export const blog = contentData.blog;
export const homeContent = contentData.home;
export const aboutContent = contentData.about;
export const contactContent = contentData.contact;
export const ctaContent = contentData.cta;
export const privacyContent = contentData.privacy;
export const footerContent = contentData.footer;
export const processSteps = contentData.process_steps;

export function getServiceBySlug(slug: string) {
  return services.find(s => s.slug === slug) || null;
}

export function getAreaBySlug(slug: string) {
  return areas.find(a => a.slug === slug) || null;
}

export function getBlogBySlug(slug: string) {
  return blog.find(b => b.slug === slug) || null;
}

export function getAllServiceSlugs() {
  return services.map(s => s.slug);
}

export function getAllAreaSlugs() {
  return areas.map(a => a.slug);
}

export function getAllBlogSlugs() {
  return blog.map(b => b.slug);
}
