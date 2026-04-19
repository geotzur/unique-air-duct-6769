'use client';

export default function ContactForm() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label className="block font-body font-medium text-sm text-text-primary mb-1">
          Name
        </label>
        <input
          type="text"
          name="name"
          className="w-full h-12 px-4 rounded-xl border border-border bg-surface font-body text-text-primary focus:outline-none focus:border-primary transition-colors"
          placeholder="Your full name"
        />
      </div>
      <div>
        <label className="block font-body font-medium text-sm text-text-primary mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          className="w-full h-12 px-4 rounded-xl border border-border bg-surface font-body text-text-primary focus:outline-none focus:border-primary transition-colors"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label className="block font-body font-medium text-sm text-text-primary mb-1">
          Phone
        </label>
        <input
          type="tel"
          name="phone"
          className="w-full h-12 px-4 rounded-xl border border-border bg-surface font-body text-text-primary focus:outline-none focus:border-primary transition-colors"
          placeholder="(555) 000-0000"
        />
      </div>
      <div>
        <label className="block font-body font-medium text-sm text-text-primary mb-1">
          Service Needed
        </label>
        <select
          name="service"
          className="w-full h-12 px-4 rounded-xl border border-border bg-surface font-body text-text-primary focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">Select a service</option>
          <option value="residential">Residential Duct Cleaning</option>
          <option value="commercial">Commercial Duct Cleaning</option>
          <option value="dryer-vent">Dryer Vent Cleaning</option>
          <option value="hvac-inspection">HVAC Inspection</option>
          <option value="mold">Mold Remediation</option>
          <option value="air-purification">Air Purification</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="block font-body font-medium text-sm text-text-primary mb-1">
          Message
        </label>
        <textarea
          name="message"
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-border bg-surface font-body text-text-primary focus:outline-none focus:border-primary transition-colors resize-none"
          placeholder="Tell us about your project..."
        />
      </div>
      <button
        type="submit"
        className="h-12 rounded-full bg-accent text-white font-heading font-bold uppercase text-sm tracking-wide transition-transform hover:scale-105"
      >
        Send Message
      </button>
    </form>
  );
}
