"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { partners } from "@/lib/data";

export function PartnersSection() {
  return (
    <section className="border-y border-border/50 py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <h3 className="font-heading text-lg font-medium text-title">
            Trusted by top companies
          </h3>
        </FadeIn>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {partners.map((partner, index) => (
            <FadeIn key={partner} delay={index * 0.08}>
              <div className="flex h-20 items-center justify-center rounded-xl border border-border/50 bg-bg-2/30 px-4 transition-all hover:border-accent/20 hover:bg-bg-2/60">
                <span className="font-heading text-sm font-semibold tracking-wide text-meta transition-colors hover:text-title">
                  {partner}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
