"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface ForkliftIllustrationProps {
  /** When true, shows a plomo-ácido / litio toggle below the illustration.
   * When false, renders a static lithium-pack state only (used in Hero,
   * where a competing interactive control would be a distraction). */
  interactive?: boolean;
  className?: string;
}

type Technology = "litio" | "plomo";

const BATTERY_BY_TECH = {
  litio: {
    label: "QUANTUM",
    box: { x: 68, y: 100, width: 92, height: 30 },
    fill: "rgba(73,104,162,0.35)",
    stroke: "rgba(0,191,255,0.8)",
    textColor: "#dbe8ff",
    glow: true,
  },
  plomo: {
    label: "GENÉRICA",
    box: { x: 54, y: 92, width: 120, height: 46 },
    fill: "rgba(120,120,128,0.3)",
    stroke: "rgba(168,176,184,0.6)",
    textColor: "#c7ccd1",
    glow: false,
  },
} as const;

const CAPTION_BY_TECH: Record<Technology, string> = {
  litio: "Más liviana, carga rápida, sin mantenimiento",
  plomo: "Más pesada, carga lenta, mantenimiento periódico",
};

/** Original schematic illustration — not a stock photo — of a forklift with
 * its battery compartment. Optionally toggles between a plomo-ácido and a
 * litio pack to visualize the size/weight/glow difference. */
export function ForkliftIllustration({ interactive = true, className }: ForkliftIllustrationProps) {
  const [tech, setTech] = useState<Technology>("litio");
  const battery = BATTERY_BY_TECH[tech];

  return (
    <div className={className}>
      <svg viewBox="0 0 300 180" className="h-full w-full" aria-hidden="true">
        <line x1="262" y1="15" x2="262" y2="140" stroke="rgba(73,104,162,0.5)" strokeWidth={3} />
        <line x1="278" y1="15" x2="278" y2="140" stroke="rgba(73,104,162,0.5)" strokeWidth={3} />
        <rect x="276" y="128" width="24" height="7" rx="2" fill="rgba(73,104,162,0.6)" />
        <rect x="276" y="140" width="24" height="7" rx="2" fill="rgba(73,104,162,0.6)" />

        <rect x="150" y="38" width="72" height="56" rx="8" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={2} />
        <line x1="160" y1="38" x2="160" y2="94" stroke="rgba(255,255,255,0.15)" strokeWidth={1.5} />
        <line x1="212" y1="38" x2="212" y2="94" stroke="rgba(255,255,255,0.15)" strokeWidth={1.5} />

        <rect x="40" y="92" width="222" height="46" rx="10" fill="rgba(22,50,105,0.4)" stroke="rgba(73,104,162,0.4)" strokeWidth={2} />

        <motion.rect
          animate={{
            x: battery.box.x,
            y: battery.box.y,
            width: battery.box.width,
            height: battery.box.height,
            fill: battery.fill,
            stroke: battery.stroke,
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          rx="6"
          strokeWidth={1.5}
        />
        {battery.glow && (
          <motion.rect
            x={battery.box.x}
            y={battery.box.y}
            width={battery.box.width}
            height={battery.box.height}
            rx="6"
            fill="rgba(0,191,255,0.3)"
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <AnimatePresence mode="wait">
          <motion.text
            key={tech}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, x: battery.box.x + battery.box.width / 2, y: battery.box.y + battery.box.height / 2 + 4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            textAnchor="middle"
            fontSize="8"
            letterSpacing="0.05em"
            fontFamily="monospace"
            fill={battery.textColor}
            fontWeight={700}
          >
            {battery.label}
          </motion.text>
        </AnimatePresence>

        <circle cx="78" cy="150" r="20" fill="#05070d" stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
        <circle cx="78" cy="150" r="7" fill="rgba(73,104,162,0.6)" />
        <circle cx="222" cy="150" r="20" fill="#05070d" stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
        <circle cx="222" cy="150" r="7" fill="rgba(73,104,162,0.6)" />
      </svg>

      {interactive && (
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="inline-flex rounded-full border border-foreground/10 bg-foreground/[0.02] p-1">
            {(["plomo", "litio"] as Technology[]).map((value) => (
              <button
                key={value}
                onClick={() => setTech(value)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  tech === value
                    ? "bg-quantum-navy-light/20 text-foreground"
                    : "text-foreground/50 hover:text-foreground/80"
                }`}
              >
                {value === "litio" ? "Litio" : "Plomo-ácido"}
              </button>
            ))}
          </div>
          <p className="text-center text-xs text-muted-foreground">{CAPTION_BY_TECH[tech]}</p>
        </div>
      )}
    </div>
  );
}
