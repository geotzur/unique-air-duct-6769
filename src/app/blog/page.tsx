import type { Metadata } from 'next';
import Link from 'next/link';
import { blog } from '@/lib/data';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Air Duct Cleaning Tips and Guides | Unique Air Duct Blog',
  description: 'Tips, guides, and expert advice about air duct cleaning, HVAC maintenance, and indoor air quality from Unique Air Duct in Los Angeles, CA.',
};

export default function BlogPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Blog', url: '/blog/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-14 md:py-24 lg:py-32"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-6xl uppercase text-white">
            Our Blog
          </h1>
          <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">
            Tips and insights for cleaner indoor air in Los Angeles
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blog.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="group bg-white rounded-xl border border-border overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-brand-lg"
              >
                <div className="p-6">
                  <span className="inline-block mb-3 px-3 py-1 rounded-full bg-primary-light text-primary font-body font-semibold text-xs uppercase tracking-wide">
                    {post.category}
                  </span>
                  <h2 className="font-heading font-bold text-xl text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  <p className="font-body text-[15px] text-text-secondary line-clamp-3">
                    {post.excerpt}
                  </p>
                  <span className="inline-block mt-4 font-body font-semibold text-sm text-primary">
                    Read Article &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
