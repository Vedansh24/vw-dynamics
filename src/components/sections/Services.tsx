"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Globe, LayoutGrid, Server, Webhook } from "lucide-react";
import type { MouseEvent } from "react";
import {
  DURATION,
  EASE_ARCHITECTURAL,
  VIEWPORT,
} from "@/components/motion/constants";
import { MaskedReveal } from "@/components/motion/MaskedReveal";

interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: typeof Globe;
}

const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Custom Business Websites & Portals",
    description:
      "Mobile-first, SEO-ready platforms built for speed and lead conversion.",
    deliverables: [
      "App Router architecture",
      "Technical SEO & OpenGraph",
      "Sub-second mobile performance",
    ],
    icon: Globe,
  },
  {
    index: "02",
    title: "Custom CRMs & Admin Dashboards",
    description:
      "Role-based internal tools to manage inventory, leads, staff, and daily operations.",
    deliverables: [
      "Role-scoped access control",
      "Pipeline & inventory tracking",
      "Audit logs & analytics",
    ],
    icon: LayoutGrid,
  },
  {
    index: "03",
    title: "Automation & Portal Integrations",
    description:
      "Automated lead webhooks, brand watermarking, and 1-click WhatsApp workflows.",
    deliverables: [
      "Real-time webhook routing",
      "On-the-fly image watermarking",
      "1-click WhatsApp list sharing",
    ],
    icon: Webhook,
  },
  {
    index: "04",
    title: "Full-Cycle Deployment & AMC",
    description:
      "Cloud architecture, custom domains, SSL security, and ongoing support.",
    deliverables: [
      "Zero-downtime deployments",
      "Domain, DNS & SSL hardening",
      "Predictable retainer maintenance",
    ],
    icon: Server,
  },
];

interface BentoServiceCardProps {
  service: ServiceItem;
  idx: number;
}

function BentoServiceCard({ service, idx }: BentoServiceCardProps) {
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const Icon = service.icon;

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.04), transparent 70%)`;

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{
        duration: DURATION.base,
        delay: idx * 0.06,
        ease: EASE_ARCHITECTURAL,
      }}
      onMouseMove={handleMouseMove}
      className="group bg-charcoal relative overflow-hidden rounded-2xl border border-zinc-800 p-8 transition-colors duration-300 hover:border-zinc-600 md:p-10"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-8">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-widest text-zinc-500">
              {service.index}
            </span>
            <div className="bg-surface-dark flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 text-zinc-200 transition-colors duration-300 group-hover:border-zinc-600 group-hover:text-white">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>

          <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
            {service.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {service.description}
          </p>
        </div>

        <ul className="space-y-2 border-t border-zinc-800/80 pt-6">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-xs font-medium text-zinc-300"
            >
              <span className="h-1 w-1 rounded-full bg-zinc-500 transition-colors duration-300 group-hover:bg-white" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function Services() {
  return (
    <section
      id="solutions"
      className="relative z-10 -mt-8 scroll-mt-16 rounded-t-[2rem] bg-black py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-800 pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
              01 / Solutions
            </p>
            <MaskedReveal className="mt-4">
              <h2 className="text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Software Built Around How Your Business Actually Operates.
              </h2>
            </MaskedReveal>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            No bloated templates or stitched-together plugins. Every system is
            architected cleanly from database schema to user interface.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {SERVICES.map((service, idx) => (
            <BentoServiceCard key={service.index} service={service} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
