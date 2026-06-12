"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { features } from "@/lib/data";

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <FadeIn>
              <p className="section-label">Empower your business</p>
              <h2 className="section-title mt-4 text-3xl sm:text-4xl lg:text-5xl">
                We enable smarter digital growth
              </h2>
              <p className="mt-6 text-base leading-relaxed text-meta">
                Soft helps firms harness the power of AI to improve work, using smart tools
                and secure platforms made for growth.
              </p>
              <Link href="#about" className="btn-outline mt-8 inline-flex">
                About Us
              </Link>
            </FadeIn>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {features.map((feature, index) => (
              <FadeIn key={feature.title} delay={index * 0.15}>
                <article className="group glass-card overflow-hidden rounded-2xl transition-all duration-300 hover:border-accent/30">
                  <div className="relative aspect-[740/705] overflow-hidden">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-semibold text-title">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-meta">
                      {feature.description}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
