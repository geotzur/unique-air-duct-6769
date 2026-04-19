import type { Metadata } from 'next';
import Link from 'next/link';
import { blog, services, getBlogBySlug } from '@/lib/data';
import { BreadcrumbJsonLd, ArticleJsonLd } from '@/components/JsonLd';

export function generateStaticParams() {
  return blog.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogBySlug(params.slug);
  if (!post) return { title: 'Post Not Found | Unique Air Duct' };
  return {
    title: `${post.title} | Unique Air Duct Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogBySlug(params.slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="font-heading text-2xl text-text-primary">Post not found.</p>
      </div>
    );
  }

  // Suggest 3 related services
  const relatedServices = services.slice(0, 3);

  return (
    <>
      <ArticleJsonLd
        headline={post.title}
        description={post.excerpt}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Blog', url: '/blog/' },
          { name: post.title, url: `/blog/${params.slug}/` },
        ]}
      />

      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-12 md:py-20 lg:py-28"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <span className="inline-block mb-4 px-3 py-1 rounded-full bg-white/10 text-white/80 font-body font-semibold text-xs uppercase tracking-wide">
            {post.category}
          </span>
          <h1 className="font-heading font-black text-3xl md:text-5xl text-white leading-tight">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav className="mb-8 font-body text-sm text-text-secondary">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog/" className="hover:text-primary transition-colors">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-text-primary">{post.title}</span>
          </nav>

          {post.content.map((p: string, i: number) => (
            <p
              key={i}
              className="font-body font-normal text-text-secondary leading-relaxed mb-6"
              style={{ fontSize: '17px' }}
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Related Services */}
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-2xl uppercase text-text-primary mb-6">
            Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}/`}
                className="bg-white border border-border rounded-xl px-5 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-brand-md hover:border-secondary"
              >
                <h3 className="font-heading font-bold text-sm text-text-primary">
                  {svc.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-10 md:py-16 text-center"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading font-black text-3xl uppercase text-white mb-4">
            Need Professional Help?
          </h2>
          <p className="font-body text-lg text-white/80 mb-8">
            Contact Unique Air Duct for a free inspection and estimate.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-accent text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
          >
            Get Free Estimate
          </Link>
        </div>
      </section>
    </>
  );
}
