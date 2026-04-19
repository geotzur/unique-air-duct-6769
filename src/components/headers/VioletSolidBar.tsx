'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Areas', href: '/areas' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Testimonials', href: '/testimonials' },
];

const PHONE = '(555) 841-2377';
const PHONE_HREF = 'tel:+15558412377';

export default function VioletSolidBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-primary transition-all duration-300 ${
        scrolled ? 'backdrop-blur shadow-brand-md' : ''
      }`}
      style={{ height: scrolled ? 56 : 64 }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/logo.jpg"
            alt="Unique Air Duct"
            width={120}
            height={48}
            className="h-10 w-auto md:h-12"
            style={{ filter: 'brightness(0) invert(1)' }}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-heading text-[13px] font-bold uppercase tracking-wide text-white transition-opacity hover:opacity-80"
            >
              {link.label}
            </Link>
          ))}

          {/* CTA pill */}
          <Link
            href={PHONE_HREF}
            className="flex h-10 items-center rounded-full bg-accent px-6 font-heading text-[13px] font-bold uppercase text-surface-dark transition-transform hover:scale-105"
          >
            <PhoneIcon className="mr-2 h-4 w-4" />
            Call Now {PHONE}
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="flex items-center justify-center md:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary md:hidden">
          {/* Close button */}
          <button
            className="absolute right-6 top-4"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Links */}
          <nav className="flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-heading text-2xl font-extrabold uppercase text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile CTA */}
          <Link
            href={PHONE_HREF}
            onClick={() => setMobileOpen(false)}
            className="mt-10 flex h-12 items-center rounded-full bg-accent px-8 font-heading text-sm font-bold uppercase text-surface-dark"
          >
            <PhoneIcon className="mr-2 h-4 w-4" />
            Call Now {PHONE}
          </Link>
        </div>
      )}
    </header>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}
