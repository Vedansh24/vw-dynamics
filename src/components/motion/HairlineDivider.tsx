"use client";

import { motion } from "framer-motion";
import { DURATION, EASE_ARCHITECTURAL, VIEWPORT } from "./constants";
import { cn } from "@/lib/utils";

export interface HairlineDividerProps {
  className?: string;
  variant?: "light" | "dark";
  delay?: number;
}

export function HairlineDivider({
  className,
  variant = "light",
  delay = 0,
}: HairlineDividerProps) {
  return (
    <div className={cn("w-full overflow-hidden", className)}>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={VIEWPORT}
        transition={{
          duration: DURATION.slow,
          delay,
          ease: EASE_ARCHITECTURAL,
        }}
        className={cn(
          "h-px w-full origin-left will-change-transform",
          variant === "dark" ? "bg-hairline-dark" : "bg-hairline-light",
        )}
      />
    </div>
  );
}
