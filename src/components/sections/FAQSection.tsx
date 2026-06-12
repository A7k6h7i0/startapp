"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";

const faqs = [
  {
    question: "What is Soft and who is it for?",
    answer:
      "Soft is an AI-powered SaaS platform designed for startups, enterprises, and teams who want to automate workflows, gain insights, and scale faster with intelligent cloud tools.",
  },
  {
    question: "Can I switch between monthly and yearly plans?",
    answer:
      "Yes. You can switch your billing cycle at any time. Yearly plans offer better value with discounted rates compared to monthly billing.",
  },
  {
    question: "Does Soft integrate with existing tools?",
    answer:
      "Professional and Advanced plans include API access and integrations with popular business tools, CRMs, and analytics platforms.",
  },
  {
    question: "Is my data secure on Soft?",
    answer:
      "Absolutely. We use enterprise-grade encryption, secure cloud infrastructure, and comply with industry security standards to protect your data.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="section-label">FAQ</p>
          <h2 className="section-title mt-4 text-3xl sm:text-4xl">
            Frequently asked questions
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <FadeIn key={faq.question} delay={index * 0.08}>
                <div className="glass-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="font-heading text-base font-medium text-title">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-accent transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="border-t border-border/50 px-6 pb-6 pt-4 text-sm leading-relaxed text-meta">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
