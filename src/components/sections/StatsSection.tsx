"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { Counter } from "@/components/ui/Counter";
import { stats } from "@/lib/data";

export function StatsSection() {
  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.1}>
              <div className="glass-card rounded-2xl p-6 transition-colors hover:border-accent/20 lg:p-8">
                <div className="font-heading text-4xl font-semibold text-title lg:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-meta">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
