"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { pricingPlans } from "@/lib/data";

type BillingCycle = "monthly" | "yearly";

export function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const plans = pricingPlans[billing];

  return (
    <section id="pricing" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="section-label">Discover tailored pricing</p>
          <h2 className="section-title mt-4 text-3xl sm:text-4xl lg:text-5xl">
            Find the right Soft plan
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-4 rounded-full border border-border bg-bg-2/50 p-2">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                billing === "monthly"
                  ? "bg-accent text-bg"
                  : "text-meta hover:text-title"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              aria-label="Toggle billing"
              className={`relative h-7 w-12 rounded-full transition-colors ${
                billing === "yearly" ? "bg-accent" : "bg-border"
              }`}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
                  billing === "yearly" ? "left-6" : "left-1"
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                billing === "yearly"
                  ? "bg-accent text-bg"
                  : "text-meta hover:text-title"
              }`}
            >
              Yearly
            </button>
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={billing}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-16 grid gap-6 lg:grid-cols-3"
          >
            {plans.map((plan, index) => (
              <FadeIn key={plan.name} delay={index * 0.1}>
                <article
                  className={`relative flex h-full flex-col rounded-2xl p-8 transition-all ${
                    plan.featured
                      ? "border-2 border-accent bg-gradient-to-b from-accent/10 to-bg-2/50 shadow-lg shadow-accent/10"
                      : "glass-card"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-semibold text-bg">
                      Popular
                    </span>
                  )}
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-title">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-sm text-meta">{plan.subtitle}</p>
                  </div>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="font-heading text-5xl font-semibold text-title">
                      ${plan.price}
                    </span>
                    <span className="text-sm text-meta">/ {plan.period}</span>
                  </div>

                  <ul className="mt-8 flex-1 space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-meta">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition-all ${
                      plan.featured
                        ? "bg-accent text-bg hover:shadow-lg hover:shadow-accent/25"
                        : "border border-border text-title hover:border-accent hover:bg-accent/5"
                    }`}
                  >
                    Get Started
                  </button>
                </article>
              </FadeIn>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
