"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "How does the medication work?",
    a: "GLP-1 medications mimic a natural hormone that targets areas of the brain that regulate appetite and food intake. It slows down stomach emptying, which helps you feel fuller for longer.",
  },
  {
    q: "Is it safe for everyone?",
    a: "While highly effective, GLP-1 therapy isn't for everyone. Our doctors carefully screen for personal and family medical history during the eligibility check to ensure safety.",
  },
  {
    q: "How long before I see results?",
    a: "Most women begin to see metabolic shifts within the first 4 weeks, with significant weight loss typically occurring over a 6 to 12 month period of consistent clinical care.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. There are no long-term commitments. You can pause or cancel your subscription at any time through the app or by messaging your care team.",
  },
  {
    q: "Is the medication delivered to my door?",
    a: "Absolutely. All medications are shipped in discreet, unbranded, temperature-controlled packaging directly to your address every month.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      className="faq-item bg-surface-container-lowest rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-[0_4px_16px_-2px_rgba(74,44,64,0.06)]"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full p-6 text-left cursor-pointer"
      >
        <span className="text-lg font-medium text-primary pr-4">{q}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="text-on-surface-variant flex-shrink-0"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-on-surface-variant leading-relaxed">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".faq-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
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
      className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-surface-container-low"
    >
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-primary text-center mb-16">
          Common Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}