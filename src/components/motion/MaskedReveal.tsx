"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { DURATION, EASE_ARCHITECTURAL, VIEWPORT } from "./constants";
import { cn } from "@/lib/utils";

export interface MaskedRevealProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}

export function MaskedReveal({
  children,
  className,
  contentClassName,
  delay = 0,
  duration = DURATION.base,
  immediate = false,
}: MaskedRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, VIEWPORT);
  const shouldReveal = immediate || isInView;

  const transition = {
    duration,
    delay,
    ease: EASE_ARCHITECTURAL,
  };

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <motion.div
        initial={{ y: "100%" }}
        animate={shouldReveal ? { y: "0%" } : { y: "100%" }}
        transition={transition}
        className={cn("will-change-transform", contentClassName)}
      >
        {children}
      </motion.div>
    </div>
  );
}
