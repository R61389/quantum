"use client";

import { motion } from "motion/react";
import {
  MapPin,
  Headset,
  Wrench,
  Stethoscope,
  HeartHandshake,
  Building2,
  User,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/motion/text-reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/scroll-reveal";

const coveragePoints = [
  { icon: Headset, label: "Atención local" },
  { icon: Stethoscope, label: "Asesoramiento técnico" },
  { icon: Wrench, label: "Mantenimiento" },
  { icon: HeartHandshake, label: "Soporte posventa" },
  { icon: Building2, label: "Atención a empresas" },
  { icon: User, label: "Atención a particulares" },
];

/** Stylized "national network" badge — deliberately abstract rather than a
 * surveyed-grade map outline, since the claim here is reach, not specific
 * branch locations (none are confirmed to list). */
function CoverageBadge() {
  return (
    <div className="relative mx-auto flex h-72 w-72 items-center justify-center">
      {[0, 1, 2].map((ring) => (
        <motion.span
          key={ring}
          className="absolute rounded-full border border-quantum-navy-light/30"
          style={{ inset: ring * 36 }}
          animate={{ opacity: [0.15, 0.5, 0.15], scale: [0.98, 1.02, 0.98] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: ring * 0.5 }}
        />
      ))}
      <div className="glass-strong relative flex h-32 w-32 flex-col items-center justify-center rounded-full">
        <MapPin className="h-6 w-6 text-quantum-navy-light" />
        <span className="mt-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-foreground">
          Bolivia
        </span>
      </div>
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 120;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-quantum-navy-light"
            style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}

export function CoverageMap() {
  return (
    <section id="soporte-bolivia" className="relative scroll-mt-28 overflow-hidden py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(73,104,162,0.14),transparent)]"
      />
      <div className="container relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="flex">
            <Badge>Soporte en Bolivia</Badge>
          </div>
          <TextReveal
            as="h2"
            text="Tecnología de litio con respaldo local en Bolivia"
            className="mt-5 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mt-4 max-w-md text-balance text-muted-foreground">
            Nuestro soporte técnico llega a todo el país — para empresas que
            dependen de sus baterías para operar y para particulares que
            necesitan asesoría cuando la necesitan, no semanas después.
          </p>

          <StaggerGroup className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {coveragePoints.map(({ icon: Icon, label }) => (
              <StaggerItem key={label}>
                <div className="flex items-center gap-2.5 rounded-xl border border-foreground/10 bg-foreground/[0.02] px-3 py-3">
                  <Icon className="h-4 w-4 shrink-0 text-quantum-navy-light" strokeWidth={1.75} />
                  <span className="text-xs font-medium text-foreground/85">{label}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <CoverageBadge />
      </div>
    </section>
  );
}
