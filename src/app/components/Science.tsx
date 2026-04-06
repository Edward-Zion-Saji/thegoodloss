"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function Science() {
  const sectionRef = useRef<HTMLElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".science-text > *",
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

      gsap.fromTo(
        ".science-image",
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      // Animated counter
      if (counterRef.current) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: 92,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counterRef.current,
            start: "top 80%",
          },
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = Math.round(obj.val) + "%";
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="science"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2 order-2 lg:order-1 science-image">
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(74,44,64,0.12)]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4krYSTFoqwCg_LOJNgKvy2aQoWGqrteJoykFm6m4KKOibyMQyrN0RYPY7mJIcJmHQILGAmGiazA7A_5a5xS06W5CRk8DXy-MhjbWyD9-pzsPErcZJxvMe0vy832Va9OXRestEt4a8bIRmaUyzeWWeNQC2Ct2jNTvVs9RjA6A4Y-KDx81DWi3m8Q9j2oWA1QGuhO80S0Q3GOpGRtvXe-xSLNk1Q5ocbohJWMW-uSY64bHNpA3EQ9ZMnlqnAj1MmNBEw3UTbJs_t2o"
                alt="Water droplets on sage green leaf representing purity and biology"
                width={600}
                height={500}
                className="object-cover w-full"
                unoptimized
              />
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-8 sm:p-10 rounded-full border border-white/20 shadow-[0_12px_32px_-4px_rgba(74,44,64,0.08)]">
              <div className="text-center">
                <span
                  ref={counterRef}
                  className="text-4xl sm:text-5xl font-headline text-primary block"
                >
                  —
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mt-1 block">
                  Success Rate
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 order-1 lg:order-2 science-text space-y-8">
          <h2 className="text-4xl md:text-5xl text-primary leading-tight">
            What is GLP-1 therapy?
          </h2>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Weight loss isn&apos;t just about willpower; it&apos;s about biology.
            GLP-1 is a naturally occurring hormone in your body that signals
            fullness to the brain and slows digestion.
          </p>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Our program uses semaglutide to mimic this hormone, helping your
            body regulate its set point naturally, without the &ldquo;food
            noise&rdquo; or constant hunger.
          </p>
          <div className="pt-4">
            <div className="p-6 bg-secondary-container/20 rounded-2xl border-l-4 border-secondary">
              <p className="text-secondary font-medium italic font-headline text-lg">
                &ldquo;It&apos;s like finally turning down the volume on
                hunger.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}