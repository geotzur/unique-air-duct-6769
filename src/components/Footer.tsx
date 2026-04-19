import Link from 'next/link';
import Image from 'next/image';

const services = [
  { slug: 'residential-duct-cleaning', name: 'Residential Duct Cleaning' },
  { slug: 'commercial-duct-cleaning', name: 'Commercial Duct Cleaning' },
  { slug: 'dryer-vent-cleaning', name: 'Dryer Vent Cleaning' },
  { slug: 'hvac-inspection', name: 'HVAC Inspection' },
  { slug: 'mold-remediation-ducts', name: 'Mold Remediation Ducts' },
  { slug: 'air-purification-systems', name: 'Air Purification Systems' },
  { slug: 'vent-and-register-cleaning', name: 'Vent & Register Cleaning' },
  { slug: 'furnace-cleaning', name: 'Furnace Cleaning' },
  { slug: 'sanitizing-deodorizing', name: 'Sanitizing & Deodorizing' },
  { slug: 'filter-replacement', name: 'Filter Replacement' },
];

const areas = [
  { slug: 'hollywood', name: 'Hollywood' },
  { slug: 'santa-monica', name: 'Santa Monica' },
  { slug: 'burbank', name: 'Burbank' },
  { slug: 'pasadena', name: 'Pasadena' },
  { slug: 'silver-lake', name: 'Silver Lake' },
  { slug: 'glendale', name: 'Glendale' },
  { slug: 'downtown-los-angeles', name: 'Downtown Los Angeles' },
  { slug: 'encino', name: 'Encino' },
];

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-accent bg-surface-dark">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1 — Brand */}
          <div>
            <Image
              src="/logo.jpg"
              alt="Unique Air Duct"
              width={120}
              height={48}
              className="mb-4 h-10 w-auto"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
            <p className="font-heading text-sm font-bold text-white">
              Unique Air Duct
            </p>
            <p className="mt-1 font-body text-sm text-white/65">
              Professional Air Duct Cleaning in Los Angeles, CA
            </p>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-bold uppercase text-white">
              Services
            </h4>
            <ul className="flex flex-col gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="font-body text-sm text-white/65 transition-all duration-200 hover:translate-x-1 hover:text-white/100"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Areas */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-bold uppercase text-white">
              Areas
            </h4>
            <ul className="flex flex-col gap-2">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/areas/${a.slug}`}
                    className="font-body text-sm text-white/65 transition-all duration-200 hover:translate-x-1 hover:text-white/100"
                  >
                    {a.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-bold uppercase text-white">
              Contact
            </h4>
            <ul className="flex flex-col gap-3 font-body text-sm text-white/65">
              <li>5820 Wilshire Blvd, Suite 200, Los Angeles, CA 90036</li>
              <li>
                <Link href="tel:+15558412377" className="transition-all duration-200 hover:text-white/100">
                  (555) 841-2377
                </Link>
              </li>
              <li>
                <Link href="mailto:info@uniqueairduct.com" className="transition-all duration-200 hover:text-white/100">
                  info@uniqueairduct.com
                </Link>
              </li>
              <li>Mon-Fri: 8am-6pm | Sat: 9am-4pm</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 sm:flex-row">
          <p className="font-body text-xs text-white/65">
            &copy; 2026 Unique Air Duct
          </p>
          <Link
            href="/privacy-policy"
            className="font-body text-xs text-white/65 transition-all duration-200 hover:text-white/100"
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
