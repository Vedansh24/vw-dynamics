import Image from "next/image";
import logoImage from "../../../public/logo.png";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

export interface VWLogoProps {
  inverted?: boolean;
  size?: "header" | "footer";
  className?: string;
}

export function VWLogo({
  inverted = false,
  size = "header",
  className,
}: VWLogoProps) {
  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      <Image
        src={logoImage}
        alt={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`}
        loading="eager"
        sizes={
          size === "footer"
            ? "(max-width: 640px) 184px, 208px"
            : "(max-width: 640px) 136px, 160px"
        }
        className={cn(
          "w-auto object-contain",
          size === "footer"
            ? "-my-3 -ml-5 h-16 sm:-ml-[22px] sm:h-[72px]"
            : "-ml-4 h-12 sm:-ml-[18px] sm:h-14",
          inverted && "brightness-0 invert",
        )}
      />
    </span>
  );
}
