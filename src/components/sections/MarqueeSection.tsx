"use client";

import { Sparkles } from "lucide-react";

const marqueeItems = [
  { text: "Visual Sparks", highlight: true },
  { text: "Digital Experiences", highlight: false },
];

const marqueeItems2 = [
  { text: "Ideas Unlimited", highlight: true },
  { text: "Artful Impact", highlight: false },
];

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: typeof marqueeItems;
  reverse?: boolean;
}) {
  const content = (
    <>
      {[...items, ...items, ...items, ...items].map((item, i) => (
        <span key={`${item.text}-${i}`} className="flex items-center gap-8 px-4">
          <span
            className={`font-heading text-4xl font-semibold sm:text-5xl lg:text-6xl ${
              item.highlight ? "gradient-text" : "text-title/80"
            }`}
          >
            {item.text}
          </span>
          <Sparkles className="h-8 w-8 shrink-0 text-accent/60" />
        </span>
      ))}
    </>
  );

  return (
    <div className="overflow-hidden py-4">
      <div className={`marquee-track ${reverse ? "marquee-track-reverse" : ""}`}>
        {content}
      </div>
    </div>
  );
}

export function MarqueeSection() {
  return (
    <section className="overflow-hidden border-y border-border/50 py-8 lg:py-12">
      <MarqueeRow items={marqueeItems} />
      <MarqueeRow items={marqueeItems2} reverse />
    </section>
  );
}
