import type { Metadata } from 'next';
import Link from 'next/link';
import { services, areas, blog } from '@/lib/data';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Sitemap | Unique Air Duct',
  description: 'Complete sitemap for Unique Air Duct website. Browse all pages, services, and service areas.',
};

export default function SitemapPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Sitemap', url: '/sitemap-page/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-12 md:py-20 lg:py-28"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-5xl uppercase text-white">
            Sitemap
          </h1>
        </div>
      </section>

      {/* Sitemap Content */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Main Pages */}
            <div>
              <h2 className="font-heading font-bold text-xl text-text-primary mb-4">Main Pages</h2>
              <ul className="space-y-2">
                <li><Link href="/" className="font-body text-primary hover:text-primary-dark transition-colors">Home</Link></li>
                <li><Link href="/about/" className="font-body text-primary hover:text-primary-dark transition-colors">About</Link></li>
                <li><Link href="/services/" className="font-body text-primary hover:text-primary-dark transition-colors">Services</Link></li>
                <li><Link href="/areas/" className="font-body text-primary hover:text-primary-dark transition-colors">Service Areas</Link></li>
                <li><Link href="/blog/" className="font-body text-primary hover:text-primary-dark transition-colors">Blog</Link></li>
                <li><Link href="/testimonials/" className="font-body text-primary hover:text-primary-dark transition-colors">Testimonials</Link></li>
                <li><Link href="/contact/" className="font-body text-primary hover:text-primary-dark transition-colors">Contact</Link></li>
                <li><Link href="/privacy-policy/" className="font-body text-primary hover:text-primary-dark transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h2 className="font-heading font-bold text-xl text-text-primary mb-4">Services</h2>
              <ul className="space-y-2">
                {services.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={`/services/${svc.slug}/`} className="font-body text-primary hover:text-primary-dark transition-colors">
                      {svc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas */}
            <div>
              <h2 className="font-heading font-bold text-xl text-text-primary mb-4">Service Areas</h2>
              <ul className="space-y-2">
                {areas.map((area) => (
                  <li key={area.slug}>
                    <Link href={`/areas/${area.slug}/`} className="font-body text-primary hover:text-primary-dark transition-colors">
                      {area.name}
                    </Link>
                    <ul className="ml-4 mt-1 space-y-1">
                      {services.map((svc) => (
                        <li key={svc.slug}>
                          <Link
                            href={`/areas/${area.slug}/${svc.slug}/`}
                            className="font-body text-sm text-text-secondary hover:text-primary transition-colors"
                          >
                            {svc.name} in {area.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>

            {/* Blog */}
            <div>
              <h2 className="font-heading font-bold text-xl text-text-primary mb-4">Blog</h2>
              <ul className="space-y-2">
                {blog.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}/`} className="font-body text-primary hover:text-primary-dark transition-colors">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
