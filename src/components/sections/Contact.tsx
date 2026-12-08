"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { DURATION, EASE_ARCHITECTURAL } from "@/components/motion/constants";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { MaskedReveal } from "@/components/motion/MaskedReveal";
import { SITE_CONFIG } from "@/data/site";
import { leadSchema, type LeadFormValues } from "@/lib/lead-schema";
import { cn } from "@/lib/utils";

const BUSINESS_TYPES = [
  "Real Estate & Property Portal",
  "Healthcare & Clinic Booking",
  "Custom CRM & Internal Dashboard",
  "SaaS / Web Application",
  "High-Converting Corporate Website",
  "Automation & Webhook Integration",
] as const;

export function Contact() {
  const [submittedData, setSubmittedData] = useState<LeadFormValues | null>(
    null,
  );
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: "",
      phone: "",
      businessType: "",
      requirement: "",
    },
  });

  const onSubmit = async (values: LeadFormValues) => {
    setSubmitError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.success) {
        setSubmitError(
          payload?.error ||
            "Unable to submit your inquiry right now. Please retry or message us directly on WhatsApp.",
        );
        return;
      }

      setSubmittedData(values);
    } catch {
      setSubmitError(
        "Network error while sending your inquiry. Please retry or message us directly on WhatsApp.",
      );
    }
  };

  const buildSubmittedWhatsAppUrl = (data: LeadFormValues): string => {
    const message = [
      `Hi VW Dynamics, I'd like to discuss a project.`,
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      `System Type: ${data.businessType}`,
      `Requirement: ${data.requirement}`,
    ].join("\n");

    return SITE_CONFIG.getWhatsAppUrl(message);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setSubmitError(null);
    reset();
  };

  return (
    <section
      id="contact"
      className="bg-stark-white text-pitch-black relative scroll-mt-16 pt-10 pb-24 md:pt-12 md:pb-32"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <HairlineDivider className="mb-16 md:mb-24" />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-muted-zinc text-[11px] font-semibold tracking-[0.14em] uppercase">
                04 / Start a Project
              </p>

              <MaskedReveal className="mt-4">
                <h2 className="text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-black sm:text-5xl">
                  Ready to build something built to last?
                </h2>
              </MaskedReveal>

              <p className="text-muted-zinc mt-5 max-w-md text-sm leading-relaxed sm:text-base">
                Share your workflow or business goals. You will speak directly
                with our lead engineering team to scope architecture, timeline,
                and fixed milestones.
              </p>

              <div className="mt-8">
                <a
                  href={SITE_CONFIG.getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hover:bg-charcoal inline-flex h-12 items-center gap-2.5 rounded-full bg-black px-6 text-sm font-semibold tracking-tight text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="border-hairline-light mt-12 space-y-4 border-t pt-8 text-sm">
              <div className="flex items-center gap-3">
                <Phone
                  className="text-muted-zinc h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-medium text-black underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-black"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  className="text-muted-zinc h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-medium text-black underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-black"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="text-muted-zinc flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>
          </div>

          {/* Right Minimalist Form Card */}
          <div className="lg:col-span-7">
            <div className="border-hairline-light rounded-3xl border bg-white p-7 shadow-[0_16px_48px_-24px_rgba(0,0,0,0.08)] sm:p-10">
              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{
                      duration: DURATION.base,
                      ease: EASE_ARCHITECTURAL,
                    }}
                    className="space-y-6 py-4"
                  >
                    <div className="border-hairline-light flex h-12 w-12 items-center justify-center rounded-full border bg-black text-white">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div>
                      <p className="text-muted-zinc text-[11px] font-semibold tracking-[0.14em] uppercase">
                        Inquiry Received
                      </p>
                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-black">
                        Thank you, {submittedData.name}.
                      </h3>
                      <p className="text-muted-zinc mt-2 text-sm leading-relaxed">
                        Your project brief has been saved for our engineering
                        team. You can also send this brief directly on WhatsApp
                        for an immediate reply, or email us at{" "}
                        {SITE_CONFIG.email}.
                      </p>
                    </div>

                    <div className="border-hairline-light bg-surface-light/70 space-y-2 rounded-2xl border p-4 text-xs">
                      <div className="border-hairline-light flex justify-between gap-4 border-b pb-2">
                        <span className="text-muted-zinc">System Type</span>
                        <span className="font-semibold text-black">
                          {submittedData.businessType}
                        </span>
                      </div>
                      <div className="border-hairline-light flex justify-between gap-4 border-b pb-2">
                        <span className="text-muted-zinc">Phone / WA</span>
                        <span className="font-semibold text-black">
                          {submittedData.phone}
                        </span>
                      </div>
                      <div className="pt-1">
                        <span className="text-muted-zinc">Requirement</span>
                        <p className="mt-1 leading-relaxed font-medium text-black">
                          {submittedData.requirement}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildSubmittedWhatsAppUrl(submittedData)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group hover:bg-charcoal inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-black px-6 text-sm font-semibold tracking-tight text-white transition-colors"
                      >
                        <MessageSquare className="h-4 w-4" aria-hidden="true" />
                        <span>Also Send on WhatsApp</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="border-hairline-light hover:bg-surface-light inline-flex h-12 cursor-pointer items-center justify-center rounded-full border bg-white px-5 text-xs font-semibold tracking-tight text-black transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{
                      duration: DURATION.base,
                      ease: EASE_ARCHITECTURAL,
                    }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold tracking-tight text-black"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Aarav Sharma"
                          {...register("name")}
                          aria-invalid={Boolean(errors.name)}
                          className={cn(
                            "mt-2 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-black transition-colors placeholder:text-zinc-400 focus:border-black focus:outline-none",
                            errors.name
                              ? "bg-surface-light/50 border-black"
                              : "border-hairline-light",
                          )}
                        />
                        {errors.name ? (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-black">
                            <AlertCircle
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.name.message}</span>
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold tracking-tight text-black"
                        >
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 98XXX XXXXX"
                          {...register("phone")}
                          aria-invalid={Boolean(errors.phone)}
                          className={cn(
                            "mt-2 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-black transition-colors placeholder:text-zinc-400 focus:border-black focus:outline-none",
                            errors.phone
                              ? "bg-surface-light/50 border-black"
                              : "border-hairline-light",
                          )}
                        />
                        {errors.phone ? (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-black">
                            <AlertCircle
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{errors.phone.message}</span>
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business-type"
                        className="block text-xs font-semibold tracking-tight text-black"
                      >
                        Business / System Type
                      </label>
                      <select
                        id="contact-business-type"
                        {...register("businessType")}
                        aria-invalid={Boolean(errors.businessType)}
                        className={cn(
                          "mt-2 h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-black transition-colors focus:border-black focus:outline-none",
                          errors.businessType
                            ? "bg-surface-light/50 border-black"
                            : "border-hairline-light",
                        )}
                      >
                        <option value="">Select what you need built...</option>
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.businessType ? (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-black">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.businessType.message}</span>
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-requirement"
                        className="block text-xs font-semibold tracking-tight text-black"
                      >
                        Project Requirement
                      </label>
                      <textarea
                        id="contact-requirement"
                        rows={4}
                        placeholder="Tell us about your current workflow, key features needed, and target launch window..."
                        {...register("requirement")}
                        aria-invalid={Boolean(errors.requirement)}
                        className={cn(
                          "mt-2 w-full resize-none rounded-xl border bg-white px-3.5 py-3 text-sm text-black transition-colors placeholder:text-zinc-400 focus:border-black focus:outline-none",
                          errors.requirement
                            ? "bg-surface-light/50 border-black"
                            : "border-hairline-light",
                        )}
                      />
                      {errors.requirement ? (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-black">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.requirement.message}</span>
                        </p>
                      ) : null}
                    </div>

                    {submitError ? (
                      <div
                        role="alert"
                        className="bg-surface-light/80 flex flex-col gap-2.5 rounded-xl border border-black p-3.5 text-xs text-black sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed font-medium">
                            {submitError}
                          </span>
                        </div>
                        <a
                          href={SITE_CONFIG.getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 font-semibold underline decoration-zinc-400 underline-offset-4 hover:decoration-black"
                        >
                          <span>Chat on WhatsApp</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    ) : null}

                    {submitError ? (
                      <div
                        role="alert"
                        className="border-black bg-surface-light/80 flex flex-col gap-2.5 rounded-xl border p-3.5 text-xs text-black sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-start gap-2">
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed font-medium">
                            {submitError}
                          </span>
                        </div>
                        <a
                          href={SITE_CONFIG.getWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 font-semibold underline decoration-zinc-400 underline-offset-4 hover:decoration-black"
                        >
                          <span>Chat on WhatsApp</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    ) : null}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group hover:bg-charcoal inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-black px-6 text-sm font-semibold tracking-tight text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Book a Free Demo &amp; Scope Call</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
