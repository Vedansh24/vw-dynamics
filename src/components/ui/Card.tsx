import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  theme?: "light" | "dark";
}

export function Card({ className, theme = "light", ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-6",
        theme === "dark"
          ? "border-hairline-dark bg-charcoal text-stark-white"
          : "border-hairline-light bg-stark-white text-pitch-black",
        className,
      )}
      {...props}
    />
  );
}
