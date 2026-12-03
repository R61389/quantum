"use client";

import { motion } from "motion/react";
import {
  Boxes,
  BatteryCharging,
  Cog,
  Truck,
  ShieldAlert,
  SlidersHorizontal,
  Gauge,
  Wrench,
  Timer,
  ArrowRight,
  Stethoscope,
  MessageCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/scroll-reveal";
import { useAssistant } from "@/components/assistant/context";
import { buildWhatsAppLink } from "@/lib/assistant/whatsapp";

const forkliftBenefits = [
  { icon: Gauge, text: "Mayor disponibilidad operativa, sin cambios de batería a mitad de turno" },
  { icon: Wrench, text: "Reducción de mantenimiento frente a plomo-ácido" },
  { icon: Timer, text: "Optimización de tiempos de carga con carga oportunista" },
  { icon: SlidersHorizontal, text: "Conversión de plomo-ácido a litio, cuando es técnicamente compatible" },
];

const otherApplications = [
  { icon: Boxes, title: "Almacenamiento y Logística", description: "Equipos de manejo de materiales en centros de distribución." },
  { icon: BatteryCharging, title: "Sistemas UPS Industriales", description: "Respaldo energético para líneas de producción y equipos críticos." },
  { icon: Cog, title: "Maquinaria Eléctrica", description: "Packs a medida para equipos industriales con motor eléctrico." },
  { icon: Truck, title: "Transporte Interno", description: "Vehículos y equipos de transporte interno en planta." },
  { icon: ShieldAlert, title: "Respaldo Energético", description: "Continuidad operativa ante cortes o fluctuaciones de red." },
  { icon: SlidersHorizontal, title: "Aplicaciones Personalizadas", description: "Ingeniería a medida para necesidades fuera de catálogo estándar." },
];

/** Original schematic illustration — not a stock photo — of a forklift with
 * a glowing lithium battery compartment, kept in the site's line-art style. */
function ForkliftIllustration() {
  return (
    <svg viewBox="0 0 300 180" className="h-full w-full" aria-hidden="true">
      <line x1="262" y1="15" x2="262" y2="140" stroke="rgba(73,104,162,0.5)" strokeWidth={3} />
      <line x1="278" y1="15" x2="278" y2="140" stroke="rgba(73,104,162,0.5)" strokeWidth={3} />
      <rect x="276" y="128" width="24" height="7" rx="2" fill="rgba(73,104,162,0.6)" />
      <rect x="276" y="140" width="24" height="7" rx="2" fill="rgba(73,104,162,0.6)" />

      <rect x="150" y="38" width="72" height="56" rx="8" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={2} />
      <line x1="160" y1="38" x2="160" y2="94" stroke="rgba(255,255,255,0.15)" strokeWidth={1.5} />
      <line x1="212" y1="38" x2="212" y2="94" stroke="rgba(255,255,255,0.15)" strokeWidth={1.5} />

      <rect x="40" y="92" width="222" height="46" rx="10" fill="rgba(22,50,105,0.4)" stroke="rgba(73,104,162,0.4)" strokeWidth={2} />

      <rect x="68" y="100" width="92" height="30" rx="6" fill="rgba(73,104,162,0.18)" stroke="rgba(73,104,162,0.7)" strokeWidth={1.5} />
      <motion.rect
        x="68"
        y="100"
        width="92"
        height="30"
        rx="6"
        fill="rgba(73,104,162,0.35)"
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <text x="114" y="119" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#dbe8ff" fontWeight={600}>
        Li
      </text>

      <circle cx="78" cy="150" r="20" fill="#05070d" stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
      <circle cx="78" cy="150" r="7" fill="rgba(73,104,162,0.6)" />
      <circle cx="222" cy="150" r="20" fill="#05070d" stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
      <circle cx="222" cy="150" r="7" fill="rgba(73,104,162,0.6)" />
    </svg>
  );
}

export function IndustrialSolutions() {
  const { openAssistant } = useAssistant();

  return (
    <section id="industrial" className="relative scroll-mt-28 overflow-hidden py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(73,104,162,0.18),transparent)]"
      />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Badge>Soluciones Industriales</Badge>
          </div>
          <TextReveal
            as="h2"
            text="La energía de tu operación no puede detenerse"
            className="mx-auto mt-5 justify-center text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-lg text-balance text-muted-foreground">
            Soluciones de baterías de litio para empresas que necesitan
            rendimiento, autonomía y continuidad operativa.
          </p>
        </div>

        {/* montacargas showcase */}
        <div className="mx-auto mt-16 grid max-w-5xl items-center gap-10 rounded-3xl border border-foreground/10 bg-foreground/[0.02] p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-quantum-navy-light">
              Protagonista Industrial
            </span>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Transforma la energía de tu flota de montacargas
            </h3>
            <ul className="mt-6 space-y-4">
              {forkliftBenefits.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-foreground/10 bg-muted text-quantum-navy-light">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => openAssistant("comercial")}>
                Cotizar batería industrial
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={() => openAssistant("diagnostico")}>
                <Stethoscope className="h-4 w-4" />
                Solicitar evaluación técnica
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-md"
          >
            <ForkliftIllustration />
          </motion.div>
        </div>

        {/* other industrial applications */}
        <div className="mt-16">
          <p className="text-center text-sm font-medium uppercase tracking-[0.2em] text-quantum-navy-light">
            Más allá de montacargas
          </p>
          <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherApplications.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-foreground/10 bg-gradient-to-br from-quantum-navy/30 to-quantum-navy-light/20 text-quantum-navy-light">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-foreground">{title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={buildWhatsAppLink(
              "Hola, quisiera hablar con un ingeniero comercial sobre soluciones industriales de baterías de litio."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-quantum-navy-light hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Hablar con un ingeniero comercial
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
