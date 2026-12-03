"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight, MessageCircle, ChevronDown, ShieldCheck, Cog, HeartHandshake } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/motion/text-reveal";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { IsotopeCanvas } from "@/components/motion/isotope-canvas";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] scroll-mt-28 flex-col justify-center overflow-hidden bg-background pb-20 pt-40 lg:pb-32 lg:pt-48"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <IsotopeCanvas />
      </div>

      {/* legibility scrim behind the copy column — canvas stays fully visible elsewhere */}
      <div
        className="absolute inset-y-0 left-0 w-full lg:w-[64%]"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,7,13,0.85) 0%, rgba(5,7,13,0.6) 55%, transparent 100%)",
        }}
      />

      <div className="container relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-quantum-navy-light" />
              Soluciones Energéticas Industriales · Bolivia
            </Badge>
          </motion.div>

          <TextReveal
            as="h1"
            text="Tu operación no puede detenerse."
            trigger="mount"
            accentLastWords={1}
            className="mt-6 max-w-xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-muted-foreground"
          >
            Soluciones avanzadas en baterías de litio para empresas e
            industrias que necesitan energía, rendimiento y continuidad
            operativa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton>
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="#cotizador">
                  Solicitar cotización
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <a href="#industrial">
                  <MessageCircle className="h-4 w-4" />
                  Descubrir nuestras soluciones
                </a>
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-foreground/10 pt-8"
          >
            {[
              { Icon: ShieldCheck, label: "Soporte técnico en toda Bolivia" },
              { Icon: Cog, label: "Ingeniería y soluciones a medida" },
              { Icon: HeartHandshake, label: "Acompañamiento durante toda la vida útil" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-foreground/10 bg-foreground/[0.03] text-quantum-cyan">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <p className="max-w-[9rem] text-xs font-medium text-foreground/80">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden overflow-hidden rounded-3xl border border-foreground/10 lg:block"
        >
          <Image
            src="/images/warehouse-aisle.jpg"
            alt="Nave industrial con racks de almacenamiento, lista para equipos con energía de litio"
            width={1400}
            height={2100}
            priority
            className="h-[34rem] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-quantum-navy/95 via-quantum-navy/10 to-quantum-navy/30" />
          <div
            aria-hidden
            className="absolute inset-x-8 bottom-24 h-16 rounded-full bg-quantum-cyan/20 blur-3xl"
          />

          <div className="absolute inset-x-0 bottom-0 p-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-quantum-cyan">
              Energía Industrial en Marcha
            </p>
            <p className="mt-2 max-w-[22rem] text-sm leading-relaxed text-white/80">
              Baterías de litio diseñadas para la operación real de bodegas y
              plantas industriales en Bolivia.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#trusted-by"
        aria-label="Desplázate hacia abajo"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-foreground/40 lg:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Explorar</span>
        <ChevronDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
}
