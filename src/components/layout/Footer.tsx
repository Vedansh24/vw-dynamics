import { ArrowUpRight } from "lucide-react";
import { HairlineDivider } from "@/components/motion/HairlineDivider";
import { VWLogo } from "@/components/ui/VWLogo";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-pitch-black text-stark-white pt-20 pb-12 md:pt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <VWLogo inverted size="footer" />
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-12 sm:gap-16">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SITE_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-zinc-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="text-zinc-300 transition-colors hover:text-white"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-zinc-300 transition-colors hover:text-white"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-zinc-300 transition-colors hover:text-white"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li className="text-xs text-zinc-500">
                  {SITE_CONFIG.location}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="mt-16 select-none md:mt-24">
          <p className="text-center text-[clamp(2.5rem,11vw,7.5rem)] leading-none font-extrabold tracking-[-0.04em] text-white">
            VW DYNAMICS
          </p>
        </div>

        <HairlineDivider variant="dark" className="mt-10 mb-8" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
          <p>© 2026 VW Dynamics. All rights reserved.</p>
          <p>{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
