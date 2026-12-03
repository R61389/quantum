"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { MouseGlow } from "@/components/motion/mouse-glow";
import { useAssistant } from "@/components/assistant/context";

export function FinalCTA() {
  const { openAssistant } = useAssistant();

  return (
    <section id="contacto" className="relative scroll-mt-28 overflow-hidden py-28 lg:py-36">
      <Image
        src="/images/technician-warehouse.jpg"
        alt="Técnico en una planta industrial"
        fill
        sizes="100vw"
        className="object-cover object-[center_20%]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-quantum-navy/85" aria-hidden="true" />
      <div className="absolute inset-0 bg-aurora-mesh opacity-60" aria-hidden="true" />
      <MouseGlow size={640} color="rgba(0,191,255,0.25)" />
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-quantum-navy/10 blur-[120px]"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container relative text-center">
        <TextReveal
          as="h2"
          text="Construyamos la Próxima Generación de Energía"
          className="mx-auto max-w-3xl justify-center text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-balance text-lg text-muted-foreground"
        >
          Obtén una solución de almacenamiento energético diseñada
          específicamente para tus necesidades.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton>
            <Button size="lg" onClick={() => openAssistant("comercial")}>
              Solicitar Cotización
              <ArrowRight className="h-4 w-4" />
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button size="lg" variant="outline" onClick={() => openAssistant("diagnostico")}>
              <MessageCircle className="h-4 w-4" />
              Contactar Ingeniero
            </Button>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
