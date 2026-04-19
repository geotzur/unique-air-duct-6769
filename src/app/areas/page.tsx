import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { areas } from '@/lib/data';
import { getAreaImage } from '@/lib/images';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Areas We Serve | Unique Air Duct Los Angeles',
  description:
    'Unique Air Duct serves Hollywood, Santa Monica, Burbank, Pasadena, Silver Lake, Glendale, Downtown Los Angeles, and Encino with professional air duct cleaning. Free estimates.',
};

export default function AreasPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Areas', url: '/areas/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-14 md:py-24 lg:py-32"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-6xl uppercase text-white">
            Service Areas
          </h1>
          <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">
            Professional air duct cleaning across Los Angeles and surrounding communities
          </p>
        </div>
      </section>

      {/* Areas Grid */}
      <section className="bg-surface py-10 md:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {areas.map((area) => {
              const img = getAreaImage(area.slug);
              return (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}/`}
                  className="group relative rounded-xl overflow-hidden bg-white border border-border h-52 flex items-end transition-all duration-300 hover:-translate-y-2 hover:shadow-brand-lg"
                >
                  {img ? (
                    <Image
                      src={img}
                      alt={area.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
                      }}
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(19,11,38,0.75) 0%, transparent 60%)',
                    }}
                  />
                  <div className="relative z-10 p-5">
                    <h2 className="font-heading font-bold text-white text-xl mb-1">
                      {area.name}
                    </h2>
                    <p className="font-body text-sm text-white/70 line-clamp-2">
                      {area.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
