"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { StarRating } from "@/components/ui/StarRating";
import { heroImages } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="pointer-events-none absolute -left-32 top-0 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[500px] w-[500px] rounded-full bg-purple-500/10 blur-[100px]" />
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <FadeIn>
              <p className="section-label">SaaS Empowering Growth</p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="section-title mt-4 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
                Innovative{" "}
                <span className="relative inline-block">
                  <span className="gradient-text">AI SaaS</span>
                  <motion.span
                    className="absolute -bottom-1 left-0 h-0.5 w-full bg-gradient-to-r from-accent to-transparent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  />
                </span>{" "}
                solutions for business
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-meta sm:text-lg">
                Unlock growth with powerful AI-driven SaaS that helps businesses innovate,
                optimize processes, and scale faster.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <StarRating />
                  <span className="text-sm font-medium text-title">50,000+ Happy Customers</span>
                </div>
              </div>
              <Link href="#pricing" className="btn-primary mt-6 inline-flex">
                Get Started
              </Link>
            </FadeIn>
          </div>

          <div className="relative">
            <FadeIn delay={0.3} direction="right">
              <motion.div
                className="relative overflow-hidden rounded-2xl border border-border/60"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Image
                  src={heroImages.main}
                  alt="AI SaaS dashboard interface"
                  width={740}
                  height={754}
                  className="h-auto w-full object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
              </motion.div>
            </FadeIn>

            <FadeIn delay={0.45} className="mt-4">
              <motion.div
                className="overflow-hidden rounded-2xl border border-border/60"
                whileHover={{ scale: 1.01 }}
              >
                <Image
                  src={heroImages.wide}
                  alt="Team collaborating with AI tools"
                  width={1290}
                  height={475}
                  className="h-auto w-full object-cover"
                />
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
