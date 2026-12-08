import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  containerClassName?: string;
  theme?: "light" | "dark";
}

export function SectionWrapper({
  children,
  className,
  containerClassName,
  theme = "light",
  ...props
}: SectionWrapperProps) {
  return (
    <section
      className={cn(
        "scroll-mt-16 py-24 md:py-32",
        theme === "dark"
          ? "bg-pitch-black text-stark-white"
          : "bg-stark-white text-pitch-black",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-6xl px-6 md:px-10",
          containerClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
