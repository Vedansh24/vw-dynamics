"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Building2,
  Check,
  Database,
  LayoutDashboard,
  Lock,
  MessageSquare,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { useRef } from "react";
import { EASE_ARCHITECTURAL } from "@/components/motion/constants";
import { MaskedReveal } from "@/components/motion/MaskedReveal";

const TICKER_ITEMS = [
  "BUILT FOR SPEED & SCALE",
  "MOBILE-FIRST ENGINEERING",
  "CUSTOM ADMIN DASHBOARDS",
  "WHATSAPP & LEAD INTEGRATIONS",
  "DIRECT ENGINEERING TEAM",
] as const;

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Properties", icon: Building2, active: false },
  { label: "Lead CRM", icon: Database, active: false },
  { label: "Webhooks", icon: Webhook, active: false },
  { label: "WhatsApp Sync", icon: MessageSquare, active: false },
] as const;

const PIPELINE_ROWS = [
  {
    name: "Villa North — Assagao",
    stage: "Site Visit Scheduled",
    channel: "WhatsApp 1-Click",
    latency: "18s",
  },
  {
    name: "Penthouse B2 — Dona Paula",
    stage: "Qualified Lead",
    channel: "Portal Webhook",
    latency: "12s",
  },
  {
    name: "Estate Plot — Parra",
    stage: "Brochure Shared",
    channel: "Watermarked PDF",
    latency: "24s",
  },
] as const;

export function Hero() {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start 95%", "center 55%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);

  return (
    <section className="bg-stark-white text-pitch-black relative pt-16 pb-28 md:pb-36">
      {/* Slim Monochrome Ticker Banner below fixed Navbar */}
      <div
        aria-label="Engineering capabilities ticker"
        className="group relative mb-12 w-full overflow-x-hidden bg-black py-2.5 text-white sm:mb-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-black to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-black to-transparent sm:w-24"
        />

        <div className="animate-ticker-marquee flex w-max group-hover:[animation-play-state:paused] hover:[animation-play-state:paused]">
          {[0, 1].map((halfIndex) => (
            <div
              key={halfIndex}
              aria-hidden={halfIndex === 1}
              className="flex shrink-0 items-center text-[11px] font-medium tracking-[0.18em] whitespace-nowrap uppercase sm:text-xs"
            >
              {[0, 1].map((repeatIndex) =>
                TICKER_ITEMS.map((item) => (
                  <span
                    key={`${halfIndex}-${repeatIndex}-${item}`}
                    aria-hidden={halfIndex === 0 && repeatIndex === 1}
                    className="flex items-center"
                  >
                    <span className="px-5 sm:px-7">{item}</span>
                    <span aria-hidden="true" className="text-zinc-500">
                      •
                    </span>
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Opening Copy Choreography — completes under 0.8s */}
        <div className="max-w-4xl">
          <MaskedReveal immediate delay={0.05} duration={0.6}>
            <h1 className="text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-black sm:text-6xl lg:text-[4.25rem]">
              We Engineer Custom Websites, CRMs &amp; Digital Systems That
              Scale.
            </h1>
          </MaskedReveal>

          <MaskedReveal immediate delay={0.12} duration={0.55} className="mt-6">
            <p className="text-muted-zinc max-w-2xl text-base leading-relaxed sm:text-lg lg:text-xl">
              From high-converting property portals to healthcare booking
              platforms, VW Dynamics builds fast, reliable software tailored to
              your workflow.
            </p>
          </MaskedReveal>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.2,
              ease: EASE_ARCHITECTURAL,
            }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#contact"
              className="group hover:bg-charcoal inline-flex h-12 items-center gap-2.5 rounded-full bg-black px-6 text-sm font-semibold tracking-tight text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <span>Start a Project</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#work"
              className="border-hairline-light hover:bg-surface-light inline-flex h-12 items-center gap-2 rounded-full border bg-white px-6 text-sm font-semibold tracking-tight text-black transition-colors duration-200 hover:border-zinc-400 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <span>View Selected Work</span>
            </a>
          </motion.div>
        </div>

        {/* Scroll-Scrubbed Monochrome Product Showcase */}
        <div ref={showcaseRef} className="relative mt-16 md:mt-24">
          <motion.div
            style={{ scale, y }}
            className="relative will-change-transform"
          >
            {/* Desktop Browser Frame */}
            <div className="border-hairline-light overflow-hidden rounded-2xl border bg-white shadow-[0_24px_80px_-24px_rgba(0,0,0,0.12)]">
              {/* Browser Top Chrome */}
              <div className="border-hairline-light bg-surface-light/80 flex h-11 items-center justify-between border-b px-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                </div>
                <div className="border-hairline-light text-muted-zinc flex items-center gap-1.5 rounded-md border bg-white px-3 py-1 text-[11px] font-medium">
                  <Lock className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                  <span>crm.vwdynamics.app/operations</span>
                </div>
                <div className="text-muted-zinc hidden items-center gap-1.5 text-[11px] font-medium sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-black" />
                  <span>Live Telemetry</span>
                </div>
              </div>

              {/* Application Frame */}
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Sidebar */}
                <aside className="border-hairline-light bg-surface-light/40 hidden border-r p-4 md:col-span-3 md:flex md:flex-col md:justify-between">
                  <div>
                    <div className="border-hairline-light flex items-center justify-between border-b pb-3">
                      <span className="text-xs font-semibold tracking-tight text-black">
                        VW Core CRM
                      </span>
                      <span className="border-hairline-light text-muted-zinc rounded border bg-white px-1.5 py-0.5 text-[10px] font-medium">
                        v2.4
                      </span>
                    </div>
                    <ul className="mt-4 space-y-1">
                      {SIDEBAR_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li
                            key={item.label}
                            className={
                              item.active
                                ? "flex items-center gap-2.5 rounded-lg bg-black px-3 py-2 text-xs font-medium text-white"
                                : "text-muted-zinc flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium"
                            }
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{item.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="border-hairline-light mt-8 rounded-xl border bg-white p-3">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-black">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Zero Vendor Lock-In</span>
                    </div>
                    <p className="text-muted-zinc mt-1 text-[11px] leading-snug">
                      100% client-owned infrastructure &amp; schema.
                    </p>
                  </div>
                </aside>

                {/* Main Workspace */}
                <div className="p-5 sm:p-7 md:col-span-9">
                  <div className="border-hairline-light flex flex-wrap items-center justify-between gap-3 border-b pb-5">
                    <div>
                      <p className="text-muted-zinc text-[11px] font-semibold tracking-[0.12em] uppercase">
                        Operations Console
                      </p>
                      <h2 className="mt-1 text-lg font-semibold tracking-tight text-black">
                        Inventory &amp; Lead Routing Pipeline
                      </h2>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="border-hairline-light bg-surface-light inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium text-black">
                        <Activity className="h-3 w-3" aria-hidden="true" />
                        Webhooks Active
                      </span>
                    </div>
                  </div>

                  {/* Metric Strip */}
                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="border-hairline-light bg-surface-light/60 rounded-xl border p-4">
                      <p className="text-muted-zinc text-[11px] font-medium">
                        Active Listings / Slots
                      </p>
                      <p className="mt-1.5 text-2xl font-bold tracking-tight text-black tabular-nums">
                        148
                      </p>
                      <p className="text-muted-zinc mt-1 text-[11px]">
                        Auto-watermarked &amp; indexed
                      </p>
                    </div>
                    <div className="border-hairline-light bg-surface-light/60 rounded-xl border p-4">
                      <p className="text-muted-zinc text-[11px] font-medium">
                        Webhook Routing SLA
                      </p>
                      <p className="mt-1.5 text-2xl font-bold tracking-tight text-black tabular-nums">
                        &lt; 25s
                      </p>
                      <p className="text-muted-zinc mt-1 text-[11px]">
                        Instant WhatsApp dispatch
                      </p>
                    </div>
                    <div className="border-hairline-light bg-surface-light/60 rounded-xl border p-4">
                      <p className="text-muted-zinc text-[11px] font-medium">
                        System Uptime
                      </p>
                      <p className="mt-1.5 text-2xl font-bold tracking-tight text-black tabular-nums">
                        99.98%
                      </p>
                      <p className="text-muted-zinc mt-1 text-[11px]">
                        SSL &amp; automated backups
                      </p>
                    </div>
                  </div>

                  {/* Pipeline Rows */}
                  <div className="border-hairline-light mt-5 overflow-hidden rounded-xl border">
                    <div className="border-hairline-light bg-surface-light/60 text-muted-zinc grid grid-cols-12 border-b px-4 py-2.5 text-[11px] font-semibold tracking-wide uppercase">
                      <span className="col-span-5">Record</span>
                      <span className="col-span-4">Workflow Stage</span>
                      <span className="col-span-3 text-right">Dispatch</span>
                    </div>
                    <div className="divide-hairline-light divide-y bg-white">
                      {PIPELINE_ROWS.map((row) => (
                        <div
                          key={row.name}
                          className="grid grid-cols-12 items-center px-4 py-3 text-xs"
                        >
                          <span className="col-span-5 font-medium text-black">
                            {row.name}
                          </span>
                          <span className="text-muted-zinc col-span-4">
                            {row.stage}
                          </span>
                          <span className="col-span-3 text-right font-mono text-[11px] text-black">
                            {row.channel} · {row.latency}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlapping Mobile Companion Device Frame */}
            <div className="border-hairline-dark bg-charcoal hidden text-white shadow-2xl sm:absolute sm:-right-2 sm:-bottom-6 sm:block sm:w-60 sm:rounded-[1.75rem] sm:border sm:p-4 lg:right-6 lg:-bottom-8">
              <div className="border-hairline-dark flex items-center justify-between border-b pb-2.5">
                <span className="text-[10px] font-semibold tracking-[0.12em] text-zinc-400 uppercase">
                  Mobile Dispatch
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </div>
              <div className="mt-3 space-y-2.5">
                <div className="border-hairline-dark bg-surface-dark rounded-xl border p-3">
                  <p className="text-[11px] font-semibold text-white">
                    New Qualified Lead
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-400">
                    Curated 4-property shortlist generated &amp; watermarked.
                  </p>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[11px] font-semibold text-black">
                  <span>Share via WhatsApp</span>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
