import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "light" | "dark" | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  light: "border border-hairline-light bg-surface-light text-muted-zinc",
  dark: "border border-hairline-dark bg-surface-dark text-zinc-300",
  outline: "border border-hairline-light bg-transparent text-pitch-black",
};

export function Badge({ className, variant = "light", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.12em] uppercase",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
