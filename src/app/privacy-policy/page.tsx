import type { Metadata } from 'next';
import { privacyContent, company } from '@/lib/data';
import { BreadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy | Unique Air Duct',
  description: `Privacy policy for ${company.name}. Learn how we collect, use, and protect your information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy/' }]} />
      {/* Hero */}
      <section
        className="relative flex items-center justify-center py-12 md:py-20 lg:py-28"
        style={{
          background: 'linear-gradient(135deg, #7E22CE 0%, #581C87 100%)',
        }}
      >
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading font-black text-4xl md:text-5xl uppercase text-white">
            Privacy Policy
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-10 md:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 font-body text-text-secondary leading-relaxed" style={{ fontSize: '16px' }}>
          <p className="mb-6">
            <strong className="text-text-primary">Last updated:</strong> January 2025
          </p>

          <h2 className="font-heading font-bold text-xl text-text-primary mt-10 mb-4">
            1. Information We Collect
          </h2>
          <p className="mb-6">
            {privacyContent.business_name} collects the following information when you use our website or request services: {privacyContent.data_collected}
          </p>

          <h2 className="font-heading font-bold text-xl text-text-primary mt-10 mb-4">
            2. How We Use Your Information
          </h2>
          <p className="mb-6">
            We use the information you provide to respond to your inquiries, schedule service appointments, provide estimates, and improve our services. We may also use your email address to send service reminders or follow-up communications related to your appointment.
          </p>

          <h2 className="font-heading font-bold text-xl text-text-primary mt-10 mb-4">
            3. Third-Party Services
          </h2>
          <p className="mb-6">
            Our website uses the following third-party services: {privacyContent.third_party}. These services may collect anonymous usage data in accordance with their own privacy policies.
          </p>

          <h2 className="font-heading font-bold text-xl text-text-primary mt-10 mb-4">
            4. Data Security
          </h2>
          <p className="mb-6">
            We take reasonable measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of transmission over the internet is 100% secure.
          </p>

          <h2 className="font-heading font-bold text-xl text-text-primary mt-10 mb-4">
            5. Cookies
          </h2>
          <p className="mb-6">
            Our website may use cookies and similar tracking technologies to improve your browsing experience and analyze website traffic. You can control cookie settings through your browser preferences.
          </p>

          <h2 className="font-heading font-bold text-xl text-text-primary mt-10 mb-4">
            6. Your Rights
          </h2>
          <p className="mb-6">
            You have the right to request access to, correction of, or deletion of your personal information. California residents have additional rights under the California Consumer Privacy Act (CCPA). To exercise your rights, contact us at {privacyContent.email}.
          </p>

          <h2 className="font-heading font-bold text-xl text-text-primary mt-10 mb-4">
            7. Contact Us
          </h2>
          <p className="mb-6">
            If you have questions about this privacy policy, please contact us at{' '}
            <a href={`mailto:${privacyContent.email}`} className="text-primary hover:text-primary-dark transition-colors underline">
              {privacyContent.email}
            </a>.
          </p>
        </div>
      </section>
    </>
  );
}
