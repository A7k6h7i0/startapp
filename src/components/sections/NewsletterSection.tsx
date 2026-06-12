"use client";

import { ArrowRight } from "lucide-react";
import { FormEvent, useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-bg-2 to-bg p-8 sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-accent/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-purple-500/10 blur-[80px]" />

            <div className="relative text-center">
              <h2 className="section-title text-3xl sm:text-4xl">
                Join us for the latest updates!
              </h2>
              <p className="mt-4 text-base text-meta">
                Stay informed about our latest projects and insights.
              </p>

              {submitted ? (
                <p className="mt-8 text-accent">
                  Thank you for subscribing! We&apos;ll keep you updated.
                </p>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 rounded-full border border-border bg-bg/50 px-5 py-3 text-sm text-title placeholder:text-meta/60 outline-none transition-colors focus:border-accent"
                  />
                  <button type="submit" className="btn-primary shrink-0">
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
