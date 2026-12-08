"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { DURATION, EASE_ARCHITECTURAL } from "@/components/motion/constants";
import { VWLogo } from "@/components/ui/VWLogo";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot() {
  return window.scrollY > 16;
}

function getScrolledServerSnapshot() {
  return false;
}

export function Navbar() {
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolledSnapshot,
    getScrolledServerSnapshot,
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-40 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-zinc-200 bg-white/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a
          href="#"
          aria-label={`${SITE_CONFIG.name} home`}
          className="focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 focus-visible:outline-none"
        >
          <VWLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium tracking-tight text-zinc-600 transition-colors duration-200 hover:text-black focus-visible:text-black focus-visible:outline-none"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-black transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hover:bg-charcoal hidden h-9 items-center gap-2 rounded-full bg-black px-4 text-xs font-semibold tracking-tight text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:outline-none md:inline-flex"
          >
            <span>Book a Free Demo</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="border-hairline-light hover:bg-surface-light inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border bg-white text-black transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:outline-none md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DURATION.fast, ease: EASE_ARCHITECTURAL }}
            className="overflow-hidden border-t border-zinc-200 bg-white/95 backdrop-blur-md md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-5"
            >
              {SITE_CONFIG.navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: DURATION.fast,
                    delay: index * 0.04,
                    ease: EASE_ARCHITECTURAL,
                  }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-zinc-100 py-3 text-base font-medium tracking-tight text-black transition-colors last:border-b-0 hover:text-zinc-600"
                >
                  <span>{link.label}</span>
                  <ArrowRight
                    className="h-4 w-4 text-zinc-400"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: DURATION.fast,
                  delay: SITE_CONFIG.navLinks.length * 0.04,
                  ease: EASE_ARCHITECTURAL,
                }}
                className="pt-4"
              >
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="group hover:bg-charcoal flex h-11 w-full items-center justify-center gap-2 rounded-full bg-black text-sm font-semibold tracking-tight text-white transition-colors"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
