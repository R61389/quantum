"use client";

import { motion } from "motion/react";
import { Factory, BatteryCharging, Wrench, PowerOff, Recycle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/motion/text-reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/scroll-reveal";

const stages = [
  { icon: Factory, title: "Fabricación", description: "Ensamblaje y control de calidad de cada pack." },
  { icon: BatteryCharging, title: "Utilización", description: "Operación diaria con monitoreo BMS." },
  { icon: Wrench, title: "Mantenimiento", description: "Seguimiento técnico durante toda su vida útil." },
  { icon: PowerOff, title: "Fin de Vida Útil", description: "Evaluación de la batería fuera de servicio." },
  { icon: Recycle, title: "Gestión y Reciclaje", description: "Disposición responsable a través de gestores autorizados." },
];

const programPoints = [
  "Recepción de baterías usadas, según las condiciones del servicio.",
  "Evaluación técnica de baterías fuera de servicio.",
  "Gestión responsable de residuos.",
  "Recuperación y reciclaje mediante procesos o gestores autorizados.",
  "Orientación sobre disposición adecuada.",
];

export function LifecycleRecycling() {
  return (
    <section id="reciclaje" className="relative scroll-mt-28 py-28 lg:py-36">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Badge>Responsabilidad Ambiental</Badge>
          </div>
          <TextReveal
            as="h2"
            text="La energía también necesita un futuro responsable"
            accentLastWords={1}
            accentClassName="text-quantum-lithium"
            className="mx-auto mt-5 justify-center text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-lg text-balance text-muted-foreground">
            Quantum Batteries también trabaja en la gestión responsable y el
            reciclaje de baterías al final de su vida útil.
          </p>
        </div>

        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-foreground/10 lg:left-0 lg:right-0 lg:top-6 lg:h-px lg:w-full" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "left" }}
            className="absolute left-0 top-6 hidden h-px w-full bg-gradient-to-r from-quantum-navy via-quantum-navy-light to-quantum-navy-mid lg:block"
          />

          <div className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {stages.map(({ icon: Icon, title, description }, i) => {
              const isLast = i === stages.length - 1;
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-5 lg:flex-col lg:gap-4"
                >
                  <div
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-background ${
                      isLast
                        ? "border-quantum-lithium/50 text-quantum-lithium shadow-[0_0_20px_-4px_rgba(0,230,138,0.55)]"
                        : "border-quantum-navy-light/50 text-quantum-navy-light shadow-[0_0_20px_-4px_rgba(73,104,162,0.55)]"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <span className={`font-mono text-xs ${isLast ? "text-quantum-lithium" : "text-quantum-navy-light"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-foreground">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <StaggerGroup className="mx-auto mt-16 max-w-2xl space-y-3 rounded-2xl border border-quantum-lithium/15 bg-quantum-lithium/[0.03] p-6 sm:p-8">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-quantum-lithium">
            Nuestro programa de reciclaje incluye
          </p>
          {programPoints.map((point) => (
            <StaggerItem key={point}>
              <div className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-quantum-lithium" />
                <span className="text-sm text-muted-foreground">{point}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
