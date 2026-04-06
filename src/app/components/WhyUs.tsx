"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const values = [
  {
    title: "Discreet & Private",
    desc: "Your journey is your own. We ship in unbranded packaging directly to your door.",
  },
  {
    title: "Clinically Prescribed",
    desc: "No fads. Just FDA-approved science reviewed by certified Indian physicians.",
  },
  {
    title: "Always Connected",
    desc: "Message your care team anytime. We are with you at every step, every meal.",
  },
  {
    title: "Affordable Care",
    desc: "Premium medical science at a fraction of the cost of traditional clinics.",
  },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-heading",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        }
      );

      gsap.fromTo(
        ".why-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".why-card", start: "top 85%" },
        }
      );

      gsap.fromTo(
        ".collage-img",
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: { trigger: ".collage-wrapper", start: "top 75%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sanctuary"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-surface-container"
    >
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10">
          <h2 className="why-heading text-4xl md:text-5xl text-primary leading-tight">
            Designed for the Indian woman.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v) => (
              <div key={v.title} className="why-card space-y-3">
                <h4 className="text-xl font-headline text-primary">
                  {v.title}
                </h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="collage-wrapper relative h-[500px] md:h-[600px] hidden md:block">
          <div className="collage-img absolute top-0 left-0 w-1/2 h-2/3 rounded-3xl overflow-hidden shadow-xl z-10">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQQBTY6-hnlAOVb5rJPHsEeDR5Twd2i4IpPPpYoVkwqtCyHn3LlvSjJBgipWxtKzOaWS8LcFKRVW-vBbDFQO7s2nnbpGcbIEf0kJFChGw1UslVIzHddm3cqfII0GkluzSPIbco208WiYlSLtYpgS1-VbQ19Ppb0nmTpmytsC5XEIEmpMjLvkT1sNWTcCiO_y85tgBDrszzfVw3qhi-u_7Klf4zDNN_J47qhGls6lKnItUOnn80fl7Je__BKfjV2A_qNVKu1m9N3ZU"
              alt="Indian woman looking thoughtfully out of a window"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="collage-img absolute bottom-0 right-0 w-2/3 h-1/2 rounded-3xl overflow-hidden shadow-2xl z-20">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0dh76H20hfhA1WzAkvUmIm8sjKN4D91mEslzC23wfcVw_ICmcgpfUErZ906XQ7rowWAhPQNAyXec4zr_alwl2NYn-ZGeECbEzxIanU5cJehE4McYzyw23_6hQzgM_ZQNIsFKd89U7t3XUND1_c81roiZ2d3lbRLwjWKNnOY-iE2AM4bX6eJHsIIDPGHYQWdMcqSzs96Xt3ZtS1yKPHVqFxVwYXEoQohf9YO5jvlIl-gmcjkJ69TDL5wNzwvyViIGhRSrpqrOaeuI"
              alt="Healthy organic Indian breakfast spread"
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          <div className="collage-img absolute top-1/4 right-0 w-1/3 h-1/3 rounded-full overflow-hidden shadow-lg z-30 border-8 border-surface-container">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjBGv-WBSD9TttQA828gtZpfaJTBcEx8evJB9aj0kd66dBNf7vt517wgXduCrH6JEjGDcsbNz0DFvajLFymGDRmMmdo_hfAXxrQZpVtaNJ1UwsfqTIrAB1k-2pRo0ZK000Hy-94jNmqJlmyqFJ56Msi6EvfDZtsysgPDya7gyW8SRhUoMZzjnSFliVigiHa_ifn1iffs2XS55AiU_n98Hecs_1rnwC-Jzy6Thb4-VmGvxfiSYq7F_xlJ8zaKsVhYwhpdnkXKdljHg"
              alt="Smiling Indian woman feeling confident"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      </div>
    </section>
  );
}