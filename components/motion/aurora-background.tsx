import { cn } from "@/lib/utils";

interface AuroraBackgroundProps {
  className?: string;
  /** Pins the effect to the viewport so it stays visible behind the whole
   * page as it scrolls, instead of scrolling away with one section. */
  fixed?: boolean;
}

/**
 * Single flat page background (--background) plus one quiet, static glow
 * near the top. Replaces an earlier version with five drifting animated
 * blur blobs in varying tints — that read as visual noise and made each
 * section look like a slightly different color. One consistent dark
 * surface, one subtle accent, no motion.
 */
export function AuroraBackground({ className, fixed = false }: AuroraBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none inset-0 overflow-hidden bg-background",
        fixed ? "fixed z-0 h-screen w-screen" : "absolute",
        className
      )}
    >
      <div
        className="absolute left-1/2 top-0 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: "rgba(0,212,255,0.12)" }}
      />
    </div>
  );
}
