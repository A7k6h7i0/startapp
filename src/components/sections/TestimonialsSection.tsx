"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { StarRating } from "@/components/ui/StarRating";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center">
          <p className="section-label">Empowering your business with AI</p>
          <h2 className="section-title mx-auto mt-4 max-w-3xl text-3xl sm:text-4xl lg:text-5xl">
            We deliver smart SaaS solutions
          </h2>
        </FadeIn>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <FadeIn key={item.name} delay={index * 0.1}>
              <article className="glass-card flex h-full flex-col rounded-2xl p-6 transition-all hover:border-accent/20">
                <p className="flex-1 text-sm leading-relaxed text-meta">{item.quote}</p>
                <div className="mt-6">
                  <StarRating />
                  <div className="mt-4 flex items-center gap-3">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-heading text-sm font-semibold text-title">
                        {item.name}
                      </p>
                      <p className="text-xs text-meta">{item.location}</p>
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
