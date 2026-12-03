import { Zap, ShieldAlert, Calculator, Gauge, Cpu, AlertTriangle, HelpCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const notes = [
  {
    icon: HelpCircle,
    title: "¿Qué es un fusible?",
    text: "Un dispositivo de protección que interrumpe el circuito cuando la corriente supera un valor determinado, evitando daños por sobrecorriente o cortocircuito.",
  },
  {
    icon: ShieldAlert,
    title: "¿Para qué sirve un fusible en una batería?",
    text: "Protege el cableado, el BMS y la propia batería ante cortocircuitos o fallas, cortando el paso de corriente antes de que se generen daños térmicos.",
  },
  {
    icon: Calculator,
    title: "Cómo seleccionar la capacidad de un fusible",
    text: "No depende solo de los Ah de la batería: se calcula con la corriente de diseño del circuito, la tensión nominal, la capacidad de interrupción requerida, las características de la carga y las especificaciones del fabricante del equipo.",
  },
  {
    icon: Gauge,
    title: "Diferencia entre amperios y voltaje",
    text: "El voltaje (V) es la tensión que impulsa la corriente; los amperios (A) miden el flujo que realmente circula. La potencia (W) resulta de multiplicar ambos valores.",
  },
  {
    icon: Zap,
    title: "¿Qué protección necesita una batería de litio?",
    text: "Protección contra sobrecarga, sobredescarga, cortocircuito, sobretemperatura y desbalance de celdas — funciones que cumple principalmente el BMS, complementado con fusibles externos según la instalación.",
  },
  {
    icon: Cpu,
    title: "Importancia de los sistemas BMS",
    text: "El BMS monitorea voltaje, corriente y temperatura de cada celda, interrumpiendo la operación ante condiciones inseguras y balanceando las celdas para maximizar su vida útil.",
  },
  {
    icon: AlertTriangle,
    title: "Errores comunes en instalaciones de baterías",
    text: "Subdimensionar cableado o fusibles, omitir protección contra cortocircuito, mezclar baterías de distinto estado de carga o fabricante en un mismo banco, e instalar sin ventilación adecuada.",
  },
];

export function TechNotes() {
  return (
    <section id="novedades" className="relative scroll-mt-28 py-16 lg:py-20">
      <div className="container">
        <div className="mx-auto max-w-xl text-center">
          <div className="flex justify-center">
            <Badge className="text-[0.65rem]">Novedades Técnicas</Badge>
          </div>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Contenido técnico para entender mejor tu instalación
          </h2>
        </div>

        <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-3 text-xs text-muted-foreground">
          <span className="rounded-md border border-foreground/10 bg-foreground/[0.02] px-2.5 py-1 font-mono">V</span>
          <span>×</span>
          <span className="rounded-md border border-foreground/10 bg-foreground/[0.02] px-2.5 py-1 font-mono">A</span>
          <span>=</span>
          <span className="rounded-md border border-quantum-navy-light/30 bg-quantum-navy-light/[0.06] px-2.5 py-1 font-mono text-quantum-navy-light">W</span>
        </div>

        <div className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
          {notes.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-foreground/10 bg-foreground/[0.015] p-4">
              <div className="flex items-start gap-2.5">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-quantum-navy-light/70" strokeWidth={1.75} />
                <div>
                  <h3 className="text-xs font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-xl text-center text-[0.7rem] leading-relaxed text-foreground/40">
          Contenido educativo general — la selección de fusibles y
          protecciones de un sistema real siempre debe confirmarse con un
          ingeniero, considerando el caso específico de tu instalación.
        </p>
      </div>
    </section>
  );
}
