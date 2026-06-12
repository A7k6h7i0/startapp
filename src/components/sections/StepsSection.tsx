"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { steps } from "@/lib/data";

function StepCard({
  step,
  index,
  scrollYProgress,
}: {
  step: (typeof steps)[number];
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const isLast = index === steps.length - 1;
  const scale = useTransform(
    scrollYProgress,
    [index * 0.25, index * 0.25 + 0.3],
    [1, 0.92 - index * 0.02]
  );
  const opacity = useTransform(
    scrollYProgress,
    [index * 0.25, index * 0.25 + 0.2],
    [1, 0.7]
  );

  return (
    <motion.div
      style={{
        scale: isLast ? 1 : scale,
        opacity: isLast ? 1 : opacity,
        top: index * 24,
      }}
      className="sticky glass-card rounded-2xl p-8 transition-colors hover:border-accent/20"
    >
      <p className="section-label">{step.step}</p>
      <h3 className="mt-3 font-heading text-xl font-semibold text-title sm:text-2xl">
        {step.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-meta">{step.description}</p>
      <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-full border border-border bg-bg/50">
        <span className="font-heading text-lg font-bold text-accent">{index + 1}</span>
      </div>
    </motion.div>
  );
}

export function StepsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <FadeIn className="lg:sticky lg:top-32 lg:self-start">
            <p className="section-label">Automating business tasks</p>
            <h2 className="section-title mt-4 text-3xl sm:text-4xl lg:text-5xl">
              Drive growth with smart ai tools
            </h2>
            <p className="mt-6 text-base leading-relaxed text-meta">
              Soft delivers scalable AI SaaS that speeds up your work, unlocks data
              insights, and boosts business outcomes for all types of teams.
            </p>
            <Link href="#about" className="btn-outline mt-8 inline-flex">
              About Us
            </Link>
          </FadeIn>

          <div ref={containerRef} className="relative space-y-6 lg:min-h-[120vh]">
            {steps.map((step, index) => (
              <StepCard
                key={step.step}
                step={step}
                index={index}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
