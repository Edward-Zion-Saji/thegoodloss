"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-content > *",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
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
    <section
      ref={sectionRef}
      id="eligibility"
      className="py-32 md:py-40 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8UllMHEDwCCAt8GiW64JLEBwA5KNCywM9UB3H5jSEKeJ8_KnPmRC8TYuY39u-AcIdYVITc8OHsQRq07DLFhSlD00OQnFbrnc2DtnvfNeB0h7El2LfwgFmN-8et6IGm9BiOHJJXpddYfccE9x-9w8g6wwVx01OjGIWlq9dNlBf1In1K7w3p8twp3rp0FC_qI5AjltJKKED-gkkQMFCmNvvckVo4qTopcdqB1Ddlr0N73ZFIqls6jDCL8pA7gn-Y-29L7Rcf7xNaps"
          alt="Peaceful Indian garden with soft sunlight"
          fill
          className="object-cover opacity-[0.08]"
          unoptimized
        />
      </div>

      <div className="cta-content max-w-4xl mx-auto text-center space-y-10 relative z-10">
        <h2 className="text-5xl md:text-7xl text-primary leading-tight">
          Your biology isn&apos;t broken. It just needs the right support.
        </h2>
        <div className="flex flex-col items-center gap-6">
          <a
            href="#eligibility"
            className="gradient-primary text-on-primary px-12 py-5 md:py-6 rounded-2xl text-xl font-medium hover:opacity-90 transition-all duration-300 shadow-[0_16px_48px_-8px_rgba(50,23,42,0.35)] active:scale-[0.98] inline-block"
          >
            Check My Eligibility
          </a>
          <p className="text-secondary font-medium tracking-wide">
            3 minutes to see if you qualify.
          </p>
        </div>
      </div>
    </section>
  );
}