"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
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
  const transition = {
    duration,
    delay,
    ease: EASE_ARCHITECTURAL,
  };

  return (
    <div className={cn("overflow-hidden", className)}>
      {immediate ? (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          transition={transition}
          className={cn("will-change-transform", contentClassName)}
        >
          {children}
        </motion.div>
      ) : (
        <motion.div
          initial={{ y: "100%" }}
          whileInView={{ y: "0%" }}
          viewport={VIEWPORT}
          transition={transition}
          className={cn("will-change-transform", contentClassName)}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
