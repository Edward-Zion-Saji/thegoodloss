"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import Image from "next/image";

const avatars = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA2rTk5yx4SHw8D50gm6hKtUk6XeA8DQeAxPiapDexKhruzKAw0tB0LofkUQTH1x0nZq2nZRJFXBH0ksWoYkpajTDevWPtAWxo_4IAp7uRZxLoqPTkXdhl475yekvZlWD7_93_g_zbS4p7yMVEbDORHCM5RlVIhZcmGC05a3tPtOBpIVfIVu9lnT2HDe5JI_T-__HVm7877QPyRkIWSVGCXQiv7fV8_O4HjKbphSG-S4TUixy6SxuykJ3z0REwcymWfaRLo46Zz7xc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCFYRS7s-F6U5u2rnaT7uYDJG4gI_NmbQ-XCikvvQ5CBe70cRrUiy66CHikWffZT0yrhfACXEUu5XEdnEe83LgqGiJ9XCNCY9ULMUgxwE3AwcRCdC4rA7x0xwYGDQ0XsUQ_jM2H7uDM3qDbv9VHacbNkLTaXPv91-V8_3-4KFPnSLPmuuGQ_RTamFEd716D16yW3IPuqfveRE-oLzHeoi-Y73TYZz8IqwHPjLJ8wV-hR2O8RI4MQDE0RI5E7rictN151sEAp8V1yXQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuClK1-PLoWWWHcArxYLnb9m19GFRMu_oJGLP4dIh2pm_UiXET6XB8s_NxpKKc5WkXTfWw6dZmTznIbBQ9xUosPpFKu5BnWFiQpc0u-dIq5CmVmIbHIRmV_JaOKIDtYSKfvupO0RiR-ckFb6jlnumR1d6D7yAH_dgsxPe5i6UPMLZFl32njiYdc6tHwvgydK0ry57ZokTNNK2sdZzpQ7Vlex7lPhEZvInKcY15YoVHThUIJ2li3b2gHFF8pYh2jqJFF88m_3YuIOua4",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        headlineRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 }
      )
        .fromTo(
          subRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          socialRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          imageRef.current,
          { scale: 0.9, opacity: 0, rotate: 4 },
          { scale: 1, opacity: 1, rotate: 2, duration: 1.2 },
          "-=0.8"
        )
        .fromTo(
          quoteRef.current,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7 },
          "-=0.4"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-24 pt-28 pb-16 grain-overlay"
    >
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full max-w-[1440px] mx-auto relative z-10">
        <div className="lg:col-span-7 space-y-8">
          <h1
            ref={headlineRef}
            className="text-5xl md:text-7xl lg:text-[5.5rem] text-primary leading-[1.05] tracking-[-0.02em] opacity-0"
          >
            Lose weight with{" "}
            <span className="italic text-secondary">your body</span>, not
            against it.
          </h1>

          <p
            ref={subRef}
            className="text-xl md:text-2xl text-on-surface-variant max-w-xl font-light leading-relaxed opacity-0"
          >
            Science-backed GLP-1 therapy tailored for the modern Indian woman.
            100% online, clinical grade, and deeply personal.
          </p>

          <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 pt-4 opacity-0">
            <a
              href="#eligibility"
              className="gradient-primary text-on-primary px-8 py-4 rounded-xl text-lg font-medium hover:opacity-90 transition-all duration-300 shadow-[0_12px_32px_-4px_rgba(50,23,42,0.3)] active:scale-[0.98] text-center"
            >
              Check My Eligibility — It&apos;s Free
            </a>
          </div>

          <div
            ref={socialRef}
            className="flex items-center gap-4 pt-8 border-t border-outline-variant/10 opacity-0"
          >
            <div className="flex -space-x-2.5">
              {avatars.map((src, i) => (
                <Image
                  key={i}
                  src={src}
                  alt="Community member"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-surface object-cover"
                  unoptimized
                />
              ))}
            </div>
            <p className="text-sm text-on-surface-variant font-medium">
              Join 2,400+ women on their clinical sanctuary journey.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="absolute -top-16 -right-16 w-72 h-72 bg-secondary-container/30 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-primary-fixed/20 rounded-full blur-3xl -z-10" />

          <div
            ref={imageRef}
            className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-[0_32px_64px_-16px_rgba(74,44,64,0.15)] transform rotate-2 hover:rotate-0 transition-transform duration-700 opacity-0"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1vWMJ2h6eNUseKrCcABAfqrOhSA-gb1rdye8af2ZPIYD9Cqgv-WCabCjunvIyuUt9hl1RI27124ECkT9TAkP9WAD69Z67qEp_6xASXOPUogmX1vHVyVr6_tzoiM7usrpnhVw_xOex0E5ry99lX_ePFnuEQoAXXd0Adj0ZzkckKdXhtgt1V1dHSeIlKC-jS3qAyF4I-hnpk6Os8mcr6OWcUgmr17lWQoo2GCAqcnoDxeTHy4hFyC73vSGkQyd2LLyhU97VOoFGe64"
              alt="Elegant Indian woman in a sun-drenched architectural space"
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>

          <div
            ref={quoteRef}
            className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 glass p-6 rounded-2xl shadow-[0_12px_32px_-4px_rgba(74,44,64,0.08)] max-w-[220px] opacity-0"
          >
            <p className="text-[10px] font-label uppercase tracking-[0.2em] text-secondary mb-2">
              The Result
            </p>
            <p className="text-base font-headline italic text-primary leading-snug">
              &ldquo;I finally stopped fighting my appetite.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}