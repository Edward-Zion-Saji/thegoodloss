"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  "Monthly GLP-1 Medication",
  "Unlimited Doctor Consultations",
  "In-app 1-on-1 Messaging",
  "Free Monthly Eligibility Check",
];

export default function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pricing-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-surface">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-primary mb-6">
            Simple, clinical pricing.
          </h2>
          <p className="text-on-surface-variant text-lg">
            The clinical sanctuary should be accessible.
          </p>
        </div>

        <div className="pricing-card glass border border-outline-variant/20 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden shadow-[0_32px_64px_-16px_rgba(74,44,64,0.1)]">
          <div className="absolute top-0 right-0 p-6 md:p-8">
            <span className="gradient-primary text-on-primary text-[10px] uppercase tracking-[0.15em] px-4 py-2 rounded-full font-medium">
              All Inclusive
            </span>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 relative z-10">
            <div>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-6xl md:text-7xl font-headline text-primary">
                  ₹2,500
                </span>
                <span className="text-xl text-on-surface-variant italic font-headline">
                  /month
                </span>
              </div>

              <ul className="space-y-4 mb-10">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                    <span className="text-on-surface-variant">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#eligibility"
                className="inline-block gradient-primary text-on-primary w-full md:w-auto px-12 py-4 rounded-xl text-lg font-medium hover:opacity-90 transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(50,23,42,0.3)] active:scale-[0.98] text-center"
              >
                Start Your Transformation
              </a>
            </div>
          </div>

          {/* Decorative blob */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary-fixed/10 rounded-full blur-3xl" />
        </div>
      </div>
    </section>
  );
}