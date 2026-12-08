"use client";

import { motion } from "framer-motion";
import {
  DURATION,
  EASE_ARCHITECTURAL,
  VIEWPORT,
} from "@/components/motion/constants";

interface TrustPillar {
  index: string;
  title: string;
  description: string;
}

const TRUST_PILLARS: TrustPillar[] = [
  {
    index: "01",
    title: "100% Ownership",
    description: "Your domain, your database, zero vendor lock-in.",
  },
  {
    index: "02",
    title: "Mobile-First Speed",
    description: "Engineered for instant loads on Indian mobile networks.",
  },
  {
    index: "03",
    title: "Direct Engineering",
    description:
      "Work directly with the builders—no middlemen or account managers.",
  },
  {
    index: "04",
    title: "Predictable Delivery",
    description: "Fixed milestones, weekly staging demos, zero guesswork.",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Engineering principles"
      className="bg-stark-white text-pitch-black py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 divide-y divide-zinc-200 border-y border-zinc-200 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
          {TRUST_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{
                duration: DURATION.base,
                delay: idx * 0.06,
                ease: EASE_ARCHITECTURAL,
              }}
              className="flex flex-col justify-between gap-4 py-8 will-change-transform sm:px-6 sm:first:pl-0 lg:px-7 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="text-muted-zinc font-mono text-xs font-semibold tracking-wider">
                {pillar.index} /
              </span>
              <div>
                <h3 className="text-base font-semibold tracking-tight text-black">
                  {pillar.title}
                </h3>
                <p className="text-muted-zinc mt-2 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
