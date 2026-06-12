"use client";

import { BarChart3, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { ctaCards } from "@/lib/data";

const icons = [BarChart3, Sparkles];

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-bg-2/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <p className="section-label">Empower your business</p>
            <h2 className="section-title mt-4 text-3xl sm:text-4xl lg:text-5xl">
              Let&apos;s unlock your ai potential now
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-meta">
              Harness AI to drive growth and boost your results with Soft&apos;s smart cloud
              tools today.
            </p>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-2">
            {ctaCards.map((card, index) => {
              const Icon = icons[index];
              return (
                <FadeIn key={card.title} delay={0.1 + index * 0.1}>
                  <div className="glass-card group h-full rounded-2xl p-6 transition-all duration-300 hover:border-accent/30 hover:bg-bg-2/80">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-title">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-meta">
                      {card.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
