"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { floatingWords } from "@/lib/data";

function FloatingWord({
  word,
  scrollYProgress,
  x,
  yStart,
  yEnd,
  rotate,
}: {
  word: string;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  x: number;
  yStart: number;
  yEnd: number;
  rotate: number;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [yStart, yEnd]);

  return (
    <motion.span
      style={{ y, x, rotate }}
      className="absolute left-1/2 top-1/2 font-heading text-sm font-medium uppercase tracking-[0.2em] text-accent/40"
    >
      {word}
    </motion.span>
  );
}

const wordPositions = [
  { x: 30, yStart: 120, yEnd: -140, rotate: 20 },
  { x: -110, yStart: 25, yEnd: -115, rotate: -20 },
  { x: 200, yStart: 60, yEnd: -200, rotate: -20 },
  { x: -180, yStart: 40, yEnd: -180, rotate: 20 },
];

export function ParallaxSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={ref} className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {floatingWords.map((word, i) => (
          <FloatingWord
            key={word}
            word={word}
            scrollYProgress={scrollYProgress}
            {...wordPositions[i]}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-8 flex flex-wrap justify-center gap-3 lg:hidden">
            {floatingWords.map((word) => (
              <span
                key={word}
                className="rounded-full border border-border px-4 py-1.5 text-xs uppercase tracking-wider text-accent"
              >
                {word}
              </span>
            ))}
          </div>
          <motion.h2
            style={{ y: headlineY }}
            className="section-title text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Accelerate business growth with intelligent automation across every
            customer interaction
          </motion.h2>
        </FadeIn>
      </div>
    </section>
  );
}
