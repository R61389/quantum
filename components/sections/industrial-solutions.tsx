"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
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

type Technology = "litio" | "plomo";

const CAPTION_BY_TECH: Record<Technology, string> = {
  litio: "Más liviana, carga rápida, sin mantenimiento",
  plomo: "Más pesada, carga lenta, mantenimiento periódico",
};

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

export function IndustrialSolutions() {
  const { openAssistant } = useAssistant();
  const [tech, setTech] = useState<Technology>("litio");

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
            accentLastWords={1}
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
            <div className="relative overflow-hidden rounded-2xl border border-foreground/10">
              <Image
                src="/images/forklift-warehouse.jpg"
                alt="Montacargas operando en bodega industrial"
                width={1800}
                height={1695}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-quantum-navy/80 via-transparent to-transparent" />
            </div>
            <div className="mt-4 flex flex-col items-center gap-3">
              <div className="inline-flex rounded-full border border-foreground/10 bg-foreground/[0.02] p-1">
                {(["plomo", "litio"] as Technology[]).map((value) => (
                  <button
                    key={value}
                    onClick={() => setTech(value)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      tech === value
                        ? "bg-quantum-cyan/20 text-foreground"
                        : "text-foreground/50 hover:text-foreground/80"
                    }`}
                  >
                    {value === "litio" ? "Litio" : "Plomo-ácido"}
                  </button>
                ))}
              </div>
              <p className="text-center text-xs text-muted-foreground">{CAPTION_BY_TECH[tech]}</p>
            </div>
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
