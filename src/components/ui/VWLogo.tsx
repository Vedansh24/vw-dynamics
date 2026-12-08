import { cn } from "@/lib/utils";

export interface VWLogoProps {
  inverted?: boolean;
  showWordmark?: boolean;
  className?: string;
}

export function VWLogo({
  inverted = false,
  showWordmark = true,
  className,
}: VWLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 select-none",
        inverted ? "text-white" : "text-black",
        className,
      )}
    >
      <svg
        width="36"
        height="22"
        viewBox="0 0 40 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Geometric interlocking VW monogram */}
        <path
          d="M2.5 3.5L9.5 20.5L16.5 3.5"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M13.5 3.5L19.5 20.5L25 8.5L30.5 20.5L36.5 3.5"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      {showWordmark ? (
        <span className="text-[15px] font-bold tracking-[-0.03em] whitespace-nowrap">
          VW Dynamics
        </span>
      ) : null}
    </span>
  );
}
