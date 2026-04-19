import type { Metadata } from 'next';
import Link from 'next/link';
import { contactContent, company } from '@/lib/data';
import ContactForm from '@/components/ContactForm';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Contact Unique Air Duct | Free Estimates in Los Angeles, CA',
  description: 'Contact Unique Air Duct for a free air duct cleaning inspection and estimate in Los Angeles, CA. Call, email, or fill out our form. Same-day service available.',
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-14 md:py-24 lg:py-32"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-6xl uppercase text-white">
            {contactContent.headline}
          </h1>
          <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">
            {contactContent.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="font-heading font-black text-2xl uppercase text-text-primary mb-6">
                Send Us a Message
              </h2>
              <ContactForm />
            </div>

            {/* Info */}
            <div>
              <h2 className="font-heading font-black text-2xl uppercase text-text-primary mb-6">
                Contact Information
              </h2>
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-text-primary">Phone</h3>
                    <p className="font-body text-text-secondary">{company.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-text-primary">Email</h3>
                    <p className="font-body text-text-secondary">{company.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-text-primary">Address</h3>
                    <p className="font-body text-text-secondary">{contactContent.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-text-primary">Hours</h3>
                    <p className="font-body text-text-secondary">{contactContent.hours}</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-xl overflow-hidden border border-border bg-surface h-48 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-8 h-8 text-text-secondary mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="font-body text-sm text-text-secondary">Los Angeles, CA 90036</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
