"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  Clock,
  Kanban,
  Layers,
  MessageSquare,
  Shield,
  Stethoscope,
  Webhook,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DURATION, EASE_ARCHITECTURAL } from "@/components/motion/constants";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import type { Project, ProjectWireframeVariant } from "@/data/projects";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectWireframe({
  variant,
  compact = false,
}: {
  variant: ProjectWireframeVariant;
  compact?: boolean;
}) {
  if (variant === "real-estate") {
    return (
      <div className="border-hairline-light bg-surface-light/70 overflow-hidden rounded-xl border p-4">
        <div className="border-hairline-light flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-black">
            <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Catalogue &amp; Broker CRM</span>
          </div>
          <span className="border-hairline-light text-muted-zinc inline-flex items-center gap-1 rounded-full border bg-white px-2.5 py-0.5 text-[10px] font-medium">
            <Webhook className="h-2.5 w-2.5" aria-hidden="true" />
            Auto-Webhook
          </span>
        </div>

        <div
          className={cn(
            "mt-3 grid gap-2.5",
            compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2",
          )}
        >
          <div className="border-hairline-light rounded-lg border bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-zinc text-[10px] font-semibold tracking-wider uppercase">
                Asset #VGR-104
              </span>
              <span className="rounded bg-black px-1.5 py-0.5 text-[9px] font-semibold text-white">
                Watermarked
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold text-black">
              4BHK Sea-View Villa · Assagao
            </p>
            <div className="border-hairline-light text-muted-zinc mt-2.5 flex items-center justify-between border-t pt-2 text-[10px]">
              <span>Lead: Active</span>
              <span className="inline-flex items-center gap-1 font-medium text-black">
                <MessageSquare className="h-2.5 w-2.5" aria-hidden="true" />
                WA Share
              </span>
            </div>
          </div>

          <div className="border-hairline-light rounded-lg border bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="text-muted-zinc text-[10px] font-semibold tracking-wider uppercase">
                Broker Role
              </span>
              <span className="border-hairline-light bg-surface-light rounded border px-1.5 py-0.5 text-[9px] font-medium text-black">
                Senior Advisor
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold text-black">
              Shortlist Dispatch (3 Units)
            </p>
            <div className="text-muted-zinc mt-2.5 flex items-center gap-1.5 text-[10px]">
              <Check className="h-3 w-3 text-black" aria-hidden="true" />
              <span>1-click WhatsApp list synced</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "healthcare") {
    return (
      <div className="border-hairline-light bg-surface-light/70 overflow-hidden rounded-xl border p-4">
        <div className="border-hairline-light flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-black">
            <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Patient Slot Engine</span>
          </div>
          <span className="border-hairline-light text-muted-zinc inline-flex items-center gap-1 rounded-full border bg-white px-2.5 py-0.5 text-[10px] font-medium">
            <Calendar className="h-2.5 w-2.5" aria-hidden="true" />
            Live Slots
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          <div className="border-hairline-light flex items-center justify-between rounded-lg border bg-white p-3">
            <div>
              <p className="text-xs font-semibold text-black">
                Dr. A. Deshmukh · Cardiology
              </p>
              <p className="text-muted-zinc mt-0.5 text-[10px]">
                Verified Specialist · In-Clinic &amp; Video
              </p>
            </div>
            <span className="rounded-full bg-black px-2.5 py-1 text-[10px] font-semibold text-white">
              Available
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { time: "10:00 AM", selected: false },
              { time: "10:30 AM", selected: true },
              { time: "11:15 AM", selected: false },
            ].map((slot) => (
              <div
                key={slot.time}
                className={cn(
                  "flex items-center justify-center gap-1 rounded-lg border px-2 py-2 text-[11px] font-medium",
                  slot.selected
                    ? "border-black bg-black text-white"
                    : "border-hairline-light text-muted-zinc bg-white",
                )}
              >
                <Clock className="h-3 w-3" aria-hidden="true" />
                <span>{slot.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border-hairline-light bg-surface-light/70 overflow-hidden rounded-xl border p-4">
      <div className="border-hairline-light flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-black">
          <Kanban className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Multi-Tenant Workspace</span>
        </div>
        <span className="border-hairline-light text-muted-zinc inline-flex items-center gap-1 rounded-full border bg-white px-2.5 py-0.5 text-[10px] font-medium">
          <Shield className="h-2.5 w-2.5" aria-hidden="true" />
          Tenant Isolated
        </span>
      </div>

      <div
        className={cn(
          "mt-3 grid gap-2.5",
          compact ? "grid-cols-1" : "grid-cols-3",
        )}
      >
        {[
          { col: "Scoped", task: "API Webhook Auth", count: "04" },
          { col: "In Build", task: "Role Matrix UI", count: "03" },
          { col: "Verified", task: "Tenant Billing Sync", count: "09" },
        ].map((item) => (
          <div
            key={item.col}
            className="border-hairline-light rounded-lg border bg-white p-3"
          >
            <div className="text-muted-zinc flex items-center justify-between text-[10px] font-semibold uppercase">
              <span>{item.col}</span>
              <span className="font-mono text-black">{item.count}</span>
            </div>
            <p className="mt-2 text-xs font-medium text-black">{item.task}</p>
            <div className="bg-surface-light mt-2 h-1 w-full overflow-hidden rounded-full">
              <div className="h-full w-2/3 bg-black" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface StackingProjectCardProps {
  project: Project;
  idx: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  onSelect: (project: Project) => void;
}

function StackingProjectCard({
  project,
  idx,
  total,
  scrollYProgress,
  onSelect,
}: StackingProjectCardProps) {
  const isLast = idx === total - 1;
  const start = idx / total;
  const scale = useTransform(
    scrollYProgress,
    [start, 1],
    [1, isLast ? 1 : 0.95],
  );
  const opacity = useTransform(
    scrollYProgress,
    [start, 1],
    [1, isLast ? 1 : 0.85],
  );

  return (
    <div
      className="md:sticky"
      style={{
        top: `calc(6rem + ${idx * 16}px)`,
        zIndex: idx + 1,
      }}
    >
      <motion.article
        style={{ scale, opacity }}
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Inspect ${project.title} case study`}
        className="group border-hairline-light cursor-pointer rounded-3xl border bg-white p-6 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.12)] transition-colors duration-300 will-change-transform hover:border-zinc-400 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 focus-visible:outline-none sm:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Case Study Summary */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-muted-zinc font-mono text-xs font-semibold">
                  {project.index}
                </span>
                <span className="bg-hairline-light h-3 w-px" />
                <span className="border-hairline-light bg-surface-light rounded-full border px-3 py-0.5 text-[11px] font-semibold tracking-wider text-black uppercase">
                  {project.industry}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-black sm:text-4xl">
                {project.title}
              </h3>

              <p className="text-muted-zinc mt-3.5 text-sm leading-relaxed sm:text-base">
                {project.tagline}
              </p>
            </div>

            <div className="border-hairline-light mt-7 grid grid-cols-3 gap-3 border-y py-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-muted-zinc text-[10px] font-medium tracking-wide uppercase">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-black sm:text-sm">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <span className="group-hover:bg-charcoal inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-xs font-semibold tracking-tight text-white transition-colors duration-200">
                <span>Inspect Case Study</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>

              {project.isLive ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="text-muted-zinc inline-flex items-center gap-1 text-xs font-semibold tracking-tight underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-black hover:decoration-black"
                >
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="text-muted-zinc inline-flex items-center gap-1.5 text-xs font-medium">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.ctaLabel}</span>
                </span>
              )}
            </div>
          </div>

          {/* Right Monochrome UI Wireframe */}
          <div className="lg:col-span-6">
            <ProjectWireframe variant={project.wireframe} />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function CaseStudies() {
  const deckRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (!activeProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="work"
      className="bg-stark-white text-pitch-black relative scroll-mt-16 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="border-hairline-light flex flex-col justify-between gap-6 border-b pb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-muted-zinc text-[11px] font-semibold tracking-[0.14em] uppercase">
              02 / Selected Work
            </p>
            <MaskedReveal className="mt-4">
              <h2 className="text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-black sm:text-5xl">
                Production Systems Built for Real Operational Scale.
              </h2>
            </MaskedReveal>
          </div>
          <p className="text-muted-zinc max-w-sm text-sm leading-relaxed">
            Select any flagship deployment below to inspect the engineering
            challenge, architecture, and deliverables.
          </p>
        </div>

        {/* Sticky Stacking Card Deck */}
        <div
          ref={deckRef}
          className="relative mt-14 space-y-12 pb-8 md:space-y-20 md:pb-12"
        >
          {projects.map((project, idx) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              idx={idx}
              total={projects.length}
              scrollYProgress={scrollYProgress}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* Interactive Case Study Slide-Over Drawer */}
      <AnimatePresence>
        {activeProject ? (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-drawer-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE_ARCHITECTURAL }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.aside
              data-lenis-prevent
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: DURATION.base, ease: EASE_ARCHITECTURAL }}
              className="border-hairline-light relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l bg-white p-6 shadow-2xl will-change-transform sm:p-10"
            >
              <div className="border-hairline-light flex items-start justify-between gap-4 border-b pb-6">
                <div>
                  <span className="border-hairline-light bg-surface-light inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider text-black uppercase">
                    {activeProject.index} · {activeProject.industry}
                  </span>
                  <h3
                    id="case-study-drawer-title"
                    className="mt-4 text-2xl font-bold tracking-[-0.03em] text-black sm:text-3xl"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close case study drawer"
                  onClick={() => setActiveProject(null)}
                  className="border-hairline-light hover:bg-surface-light inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border bg-white text-black transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:outline-none"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-8 pb-8">
                <ProjectWireframe variant={activeProject.wireframe} compact />

                <div>
                  <h4 className="text-muted-zinc text-[11px] font-semibold tracking-[0.14em] uppercase">
                    The Challenge
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 sm:text-base">
                    {activeProject.challenge}
                  </p>
                </div>

                <div className="border-hairline-light border-t pt-6">
                  <h4 className="text-muted-zinc text-[11px] font-semibold tracking-[0.14em] uppercase">
                    Our Solution
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 sm:text-base">
                    {activeProject.solution}
                  </p>
                </div>

                <div className="border-hairline-light border-t pt-6">
                  <h4 className="text-muted-zinc text-[11px] font-semibold tracking-[0.14em] uppercase">
                    Key Deliverables
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeProject.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-black"
                      >
                        <span className="border-hairline-light bg-surface-light mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="leading-relaxed text-zinc-700">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sticky Drawer Footer CTAs */}
              <div className="border-hairline-light mt-auto flex flex-wrap items-center gap-3 border-t pt-6">
                {activeProject.isLive ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:bg-charcoal inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-black px-5 text-xs font-semibold tracking-tight text-white transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={() => setActiveProject(null)}
                    className="hover:bg-charcoal inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-black px-5 text-xs font-semibold tracking-tight text-white transition-colors"
                  >
                    <span>Private Enterprise Demo</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <a
                  href="#contact"
                  onClick={() => setActiveProject(null)}
                  className="border-hairline-light hover:bg-surface-light inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border bg-white px-5 text-xs font-semibold tracking-tight text-black transition-colors"
                >
                  <span>Build Something Similar</span>
                </a>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
