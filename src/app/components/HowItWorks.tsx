"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Eligibility Check",
    desc: "A 2-minute clinical survey to see if GLP-1 therapy is right for your biology.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgp8n-Vp8VzjYPecyYXy_nh1jDuBjJRDsgQphKUOuJF_HjNg_xwwUiOpMPv5_PIrCNklSiMrwFx_jdDmGD8aNu0N6SMotZpJQDur2YHzUfLynefisht1oslYOmUiF4BHNo_XtptD1Lzcq4BaZGKlhUmMs9xInGt09s8SunM-WJz1A1Ln4HHG-jPVWypAbOmeLxz_XiaehKQktnxGiOi6xQ87Zyqe52rtpd1-XE43dySygtuxbBGvUYM0CvTiNqE41DkNwqjAxxmnk",
    accent: "border-secondary",
    numColor: "text-secondary",
  },
  {
    num: "02",
    title: "Doctor Review",
    desc: "Our specialist physicians review your history and prescribe a personalized plan.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC6rJSuOUn_JXq3yCiG9b79EQicarAoNnRyu9d19GU3Wk2j_k04_QsX3CRYVaX5a7_v9M-O7VAWq-OPjNC_f-LxStri8erRKx1OTSyXPkOmm1_H4-wAhwxt_GZ5Ezi4anOCjZWy4wK0hfI9jfyYcjFhMbx5qn4uIT1fLa9cHw61v1R8QY7TbCLUfoMQSKG1DRSeKV6DdsR6YvEG-pR4aFJHOycHvKp5tpf0TjHaVahPMGdhM2XnipgV2vZKL6YJ8ACDkaZdFuk58-k",
    accent: "border-primary",
    numColor: "text-primary-fixed-dim",
  },
  {
    num: "03",
    title: "Home Delivery",
    desc: "Your FDA-approved medication arrives in discreet cold-chain packaging every month.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBURST3F2XB7Hoph6iI5tSc9THX61ExITOcb7dlK83N37v86gGgk_G-L2Z7Pot6Q03TEsdepwNm3HYw3_Df0sY8QkJH-MRu5TYP7yy1omSR36fWWve8tDkh8Prfp1WpusNDy3tsCpx23jTqS2hGKD2bbL7E8Qhc0sPmggjfIL2JNi2minmd-ybMXsRgNQn46dKXV7XIujAqIuuBN0H_-o_6swM8TxNpt5mjhv86F6YS-aKgxQ10RmS6a6dnsF_KeQ4a11R5Qt-Svds",
    accent: "border-tertiary-fixed-dim",
    numColor: "text-tertiary-fixed-dim",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".how-heading",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            delay: i * 0.15,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="program"
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-surface-container-low"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-16 how-heading">
          <span className="text-[11px] font-label uppercase tracking-[0.2em] text-secondary block mb-4">
            The Journey
          </span>
          <h2 className="text-4xl md:text-5xl text-primary max-w-2xl leading-tight">
            A clinical approach to sustainable weight loss.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div
              key={step.num}
              ref={(el) => { cardsRef.current[i] = el; }}
              className={`bg-surface-container-lowest p-8 rounded-[2rem] hover:shadow-[0_12px_32px_-4px_rgba(74,44,64,0.08)] transition-all duration-500 relative overflow-hidden group border-l-4 ${step.accent}`}
            >
              <div className="relative z-10">
                <span
                  className={`text-6xl font-headline ${step.numColor} opacity-40 block mb-4`}
                >
                  {step.num}
                </span>
                <h3 className="text-2xl font-headline text-primary mb-4">
                  {step.title}
                </h3>
                <p className="text-on-surface-variant mb-6 leading-relaxed">
                  {step.desc}
                </p>
                <div className="relative w-full h-48 rounded-xl overflow-hidden">
                  <Image
                    src={step.img}
                    alt={step.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}