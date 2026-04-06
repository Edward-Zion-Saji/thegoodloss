"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";

const navLinks = [
  { label: "Science", href: "#science" },
  { label: "Program", href: "#program" },
  { label: "The Sanctuary", href: "#sanctuary" },
  { label: "Journal", href: "#journal" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "glass shadow-[0_12px_32px_-4px_rgba(74,44,64,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-[1440px] mx-auto">
        <a
          href="#"
          className="text-2xl font-headline italic text-primary tracking-tight"
        >
          The Good Loss
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label tracking-[0.12em] text-[11px] uppercase text-on-surface-variant hover:text-primary transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#eligibility"
            className="hidden sm:inline-flex gradient-primary text-on-primary px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 hover:opacity-90 active:scale-95 shadow-[0_8px_24px_-4px_rgba(50,23,42,0.3)]"
          >
            Join the Program
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-primary"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {mobileOpen ? (
                <path d="M6 6L18 18M6 18L18 6" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass border-t border-outline-variant/10 px-6 pb-6 pt-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-label tracking-[0.12em] text-xs uppercase text-on-surface-variant hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#eligibility"
            onClick={() => setMobileOpen(false)}
            className="mt-4 block text-center gradient-primary text-on-primary px-6 py-3 rounded-lg font-medium text-sm"
          >
            Join the Program
          </a>
        </div>
      )}
    </nav>
  );
}