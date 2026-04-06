"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "I've tried everything—diets, gyms, fasting. The Good Loss was the first time I felt my body was actually working with me.",
    name: "Priya, 38",
    location: "Bengaluru",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQTDbL3K9_hWSkDi2nc-4EoqlcwZkA1ZUAP3fZnQTeyS9XxwwZoU4QYHNWTMU6ljII6Eru8K3DfBySuHzYjRAx83UEQLdcZ50_oTWH1EFd9nvI1EtsiavnQiu_4sV2G1l8lF6x1qpyVSwK5aw2ZkaHP91xF9KLrHTvjEv-7HESae7AfV59Vw-p735UZoDwKHXKNs3LR7F36JU-w3Gt6imhh2cOzYWnMZiU0VMBd1mwmJ46vwAOeRYr0vz1jTwvdrytzgyDlBOKMr0",
    bg: "bg-tertiary-fixed/20",
    offset: "",
  },
  {
    quote:
      "The medical support is world-class. Being able to message my doctor whenever I felt unsure made all the difference in my consistency.",
    name: "Meera, 42",
    location: "Mumbai",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkQB32KT-S4nhXuVq4cu8Qpy87e-V0epYK4YJ9FWjDAxlM5g2EKQUJexRzi2Vj5i9BppbhHJUffdyctLicUJGbpTng9a0NhMdx4gVSZYwtWvYMRcqo_dHXxZ5C3tjiVKd2zKtFgHi84dEDQAsPN1lLHiOHBh4Fj9OoM2h9R8BIHTYLLqn2eAEcw0YHiqXi-rIaBNFt1heo7fUAc1miGtkn5bRXDiqbESDUN1_545XBz32MH_l9-rHj6xKHxuGYJwlKeXlVBPiUxAs",
    bg: "bg-secondary-container/15",
    offset: "md:translate-y-12",
  },
  {
    quote:
      "Finally, a program that understands the unique health challenges we face as Indian women. No judgment, just pure science.",
    name: "Anjali, 35",
    location: "Delhi",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkCW0EpZPnTHkX_5g5jJDBOeSWnLKtd5aKcjCKSV7L9VnRTlG3Y-sb7tMQqdO-NOTHtuU_bTXRMfk2UPv2rfSANFFapbv9eDOXhRdzeKK__njCRIxUuisqAGlRZAJ4RFkfft3j55PaMvZWBDaayMD80Fbtwwab4_GCALwoa0L-nwr88Yez6gJsWOifGBS0ax_-3WRL8FYnaJg4MHfOkUBfr-c2wiEgJmNSi3yKeKr_-tatoWhE_9hRM-qzfBp_cmoJFcOdsfOAtu0",
    bg: "bg-primary-fixed/10",
    offset: "",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonial-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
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
    <section ref={sectionRef} id="journal" className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-4xl md:text-5xl text-center text-primary mb-16">
          Voices from the Sanctuary
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className={`testimonial-card ${t.bg} ${t.offset} p-8 rounded-[2rem] glass border border-white/30 transition-all duration-500 hover:shadow-[0_12px_32px_-4px_rgba(74,44,64,0.08)]`}
            >
              <p className="text-lg font-headline italic text-primary mb-6 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <Image
                  src={t.img}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover"
                  unoptimized
                />
                <div>
                  <p className="font-semibold text-primary text-sm">
                    {t.name}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}