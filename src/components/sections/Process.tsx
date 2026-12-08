"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import {
  DURATION,
  EASE_ARCHITECTURAL,
  VIEWPORT,
} from "@/components/motion/constants";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { cn } from "@/lib/utils";

interface ProcessStep {
  index: string;
  title: string;
  summary: string;
  output: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Discovery & Scope",
    summary:
      "We audit your operational bottlenecks, user roles, and third-party touchpoints to lock a clear technical specification and fixed delivery timeline.",
    output: "Deliverable: Architecture Brief & Fixed Scope",
  },
  {
    index: "02",
    title: "Design & Architecture",
    summary:
      "High-contrast interface systems, relational data schemas, and integration contracts designed simultaneously so engineering never hits design friction.",
    output: "Deliverable: Design System & Data Schema",
  },
  {
    index: "03",
    title: "Build & Staging Demo",
    summary:
      "Iterative engineering sprints with live staging URLs shared every week. Review real features on your mobile device—never static mockups.",
    output: "Deliverable: Weekly Live Staging Builds",
  },
  {
    index: "04",
    title: "Launch & Ongoing Support",
    summary:
      "Production hardening, custom domain DNS & SSL setup, automated monitoring, and predictable AMC support as your business scales.",
    output: "Deliverable: Production Handover & SLA",
  },
];

export function Process() {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 75%", "end 65%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest >= 0.8) {
      setActiveIndex(3);
    } else if (latest >= 0.55) {
      setActiveIndex(2);
    } else if (latest >= 0.25) {
      setActiveIndex(1);
    } else {
      setActiveIndex(0);
    }
  });

  return (
    <section
      id="process"
      className="bg-pitch-black text-stark-white relative scroll-mt-16 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                03 / Engineering Process
              </p>
              <MaskedReveal className="mt-4">
                <h2 className="text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                  Disciplined Execution From Scope to Production.
                </h2>
              </MaskedReveal>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                We remove agency opacity with direct engineering communication,
                verifiable weekly staging builds, and clean code ownership.
              </p>
            </div>
          </div>

          {/* Right Scroll-Drawn Precision Rail */}
          <div ref={railRef} className="relative pl-8 sm:pl-12 lg:col-span-7">
            {/* Static Dark Hairline Track */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-px bg-zinc-800"
            />
            {/* Scroll-Drawn White Precision Rail */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: scrollYProgress }}
              className="absolute top-2 bottom-2 left-0 w-px origin-top bg-white will-change-transform"
            />

            <div className="space-y-14 sm:space-y-16">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx <= activeIndex;

                return (
                  <motion.div
                    key={step.index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: DURATION.base,
                      delay: idx * 0.05,
                      ease: EASE_ARCHITECTURAL,
                    }}
                    className="relative"
                  >
                    {/* Node Marker on Rail */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-2 -left-[35px] h-[7px] w-[7px] rounded-full border transition-colors duration-300 sm:-left-[51px]",
                        isActive
                          ? "border-white bg-white"
                          : "border-zinc-700 bg-black",
                      )}
                    />

                    <div className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-sm font-semibold tracking-wider transition-colors duration-300",
                          isActive ? "text-white" : "text-[#52525B]",
                        )}
                      >
                        {step.index}
                      </span>
                      <h3 className="text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                      {step.summary}
                    </p>

                    <p className="bg-surface-dark mt-4 inline-block border border-zinc-800 px-3 py-1 font-mono text-[11px] text-zinc-300">
                      {step.output}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
