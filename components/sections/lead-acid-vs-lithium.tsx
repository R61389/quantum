"use client";

import { useState } from "react";
import { Check, Minus, Calculator } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

type Advantage = "plomo" | "litio" | "depende";

const rows: { factor: string; plomo: string; litio: string; advantage: Advantage }[] = [
  { factor: "Precio inicial", plomo: "Más económica por unidad", litio: "Mayor inversión inicial", advantage: "plomo" },
  { factor: "Costo total en su vida útil", plomo: "Más reemplazos a lo largo del tiempo", litio: "Menor costo total en uso intensivo", advantage: "litio" },
  { factor: "Peso y dimensiones", plomo: "Más pesada y voluminosa", litio: "Hasta ~50% más liviana para la misma capacidad", advantage: "litio" },
  { factor: "Vida útil", plomo: "Típicamente 1–2 años en uso diario intensivo", litio: "Típicamente 8–12 años en uso diario", advantage: "litio" },
  { factor: "Ciclos de carga", plomo: "300–500 ciclos típicos", litio: "3,000–6,000 ciclos típicos", advantage: "litio" },
  { factor: "Mantenimiento", plomo: "Revisión de electrolito y carga de ecualización", litio: "Prácticamente sin mantenimiento", advantage: "litio" },
  { factor: "Tiempo de carga", plomo: "Más lento, sensible a la sobrecarga", litio: "Más rápido, acepta carga oportunista", advantage: "litio" },
  { factor: "Eficiencia energética", plomo: "~80–85% de eficiencia típica", litio: "~95–99% de eficiencia típica", advantage: "litio" },
  { factor: "Profundidad de descarga", plomo: "Recomendado ~50% para preservar vida útil", litio: "Soporta 80–100% de forma segura", advantage: "litio" },
  { factor: "Aplicaciones recomendadas", plomo: "Uso ocasional, presupuesto ajustado, respaldo esporádico", litio: "Uso diario intensivo, alta disponibilidad, sensibilidad al peso", advantage: "depende" },
];

const advantageStyle: Record<Advantage, string> = {
  plomo: "bg-amber-400/10 text-amber-400",
  litio: "bg-emerald-400/10 text-emerald-400",
  depende: "bg-quantum-navy-light/10 text-quantum-navy-light",
};

const advantageLabel: Record<Advantage, string> = {
  plomo: "Ventaja: plomo-ácido",
  litio: "Ventaja: litio",
  depende: "Depende del caso",
};

function TcoCalculator() {
  const [years, setYears] = useState(8);
  const [plomoPrice, setPlomoPrice] = useState("");
  const [plomoLife, setPlomoLife] = useState("1.5");
  const [plomoMaintenance, setPlomoMaintenance] = useState("");
  const [litioPrice, setLitioPrice] = useState("");
  const [litioLife, setLitioLife] = useState("8");

  const plomoPriceNum = Number(plomoPrice);
  const litioPriceNum = Number(litioPrice);
  const hasInputs = plomoPriceNum > 0 && litioPriceNum > 0;

  const plomoLifeNum = Math.max(Number(plomoLife) || 1, 0.5);
  const litioLifeNum = Math.max(Number(litioLife) || 1, 0.5);

  const plomoReplacements = Math.ceil(years / plomoLifeNum);
  const litioReplacements = Math.ceil(years / litioLifeNum);

  const plomoTotal = hasInputs
    ? plomoReplacements * plomoPriceNum + (Number(plomoMaintenance) || 0) * years
    : 0;
  const litioTotal = hasInputs ? litioReplacements * litioPriceNum : 0;

  const difference = plomoTotal - litioTotal;

  return (
    <div className="glass-strong mx-auto mt-16 max-w-3xl rounded-3xl p-6 sm:p-10">
      <div className="flex items-center gap-2">
        <Calculator className="h-4 w-4 text-quantum-navy-light" />
        <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground">
          Calculadora de costo total de propiedad
        </h3>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Ingresa tus propios precios de referencia — no mostramos precios de
        catálogo aquí. La vida útil viene precargada con valores típicos de
        la tecnología, pero puedes ajustarla a tu caso.
      </p>

      <div className="mt-6">
        <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
          Horizonte de análisis: {years} años
        </label>
        <input
          type="range"
          min={2}
          max={15}
          value={years}
          onChange={(e) => setYears(Number(e.target.value))}
          className="w-full accent-[#4968A2]"
        />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-foreground/70">Plomo-ácido</p>
          <label className="mb-1 mt-3 block text-[0.65rem] text-muted-foreground">Precio por unidad (Bs)</label>
          <input
            type="number"
            placeholder="Ej: 900"
            value={plomoPrice}
            onChange={(e) => setPlomoPrice(e.target.value)}
            className="w-full rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2 text-sm text-foreground outline-none focus:border-primary/50"
          />
          <label className="mb-1 mt-3 block text-[0.65rem] text-muted-foreground">Vida útil estimada (años)</label>
          <input
            type="number"
            step="0.5"
            value={plomoLife}
            onChange={(e) => setPlomoLife(e.target.value)}
            className="w-full rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2 text-sm text-foreground outline-none focus:border-primary/50"
          />
          <label className="mb-1 mt-3 block text-[0.65rem] text-muted-foreground">Mantenimiento anual (Bs, opcional)</label>
          <input
            type="number"
            placeholder="Ej: 150"
            value={plomoMaintenance}
            onChange={(e) => setPlomoMaintenance(e.target.value)}
            className="w-full rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2 text-sm text-foreground outline-none focus:border-primary/50"
          />
        </div>

        <div className="rounded-xl border border-quantum-navy-light/30 bg-quantum-navy-light/[0.06] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-quantum-navy-light">Litio LiFePO4</p>
          <label className="mb-1 mt-3 block text-[0.65rem] text-muted-foreground">Precio por unidad (Bs)</label>
          <input
            type="number"
            placeholder="Pide tu cotización real"
            value={litioPrice}
            onChange={(e) => setLitioPrice(e.target.value)}
            className="w-full rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2 text-sm text-foreground outline-none focus:border-primary/50"
          />
          <label className="mb-1 mt-3 block text-[0.65rem] text-muted-foreground">Vida útil estimada (años)</label>
          <input
            type="number"
            step="0.5"
            value={litioLife}
            onChange={(e) => setLitioLife(e.target.value)}
            className="w-full rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2 text-sm text-foreground outline-none focus:border-primary/50"
          />
          <p className="mt-3 text-[0.65rem] text-muted-foreground">
            Mantenimiento: prácticamente nulo — no se incluye costo recurrente.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-foreground/10 bg-foreground/[0.015] p-4">
        <p className="text-[0.65rem] font-semibold uppercase tracking-wide text-foreground/60">
          Supuestos utilizados en este cálculo
        </p>
        <ul className="mt-2 space-y-1 text-[0.7rem] leading-relaxed text-muted-foreground">
          <li>• Se asume reemplazo completo al cumplir la vida útil indicada, sin valor residual de la batería anterior.</li>
          <li>• No incluye costo de instalación, financiamiento ni inflación durante el horizonte de análisis.</li>
          <li>• La vida útil real depende de tu uso efectivo (ciclos diarios, temperatura, profundidad de descarga) — estos valores son de referencia, no una garantía.</li>
          <li>• El mantenimiento de litio se asume nulo; el de plomo-ácido solo se cuenta si lo ingresas arriba.</li>
        </ul>
      </div>

      {hasInputs ? (
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4">
            <div>
              <p className="text-xs text-muted-foreground">Costo total · Plomo-ácido ({plomoReplacements}x reemplazo{plomoReplacements > 1 ? "s" : ""})</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                Bs {Math.round(plomoTotal).toLocaleString("es-BO")}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-quantum-navy-light/30 bg-quantum-navy-light/[0.06] p-4">
            <div>
              <p className="text-xs text-quantum-navy-light">Costo total · Litio ({litioReplacements}x reemplazo{litioReplacements > 1 ? "s" : ""})</p>
              <p className="mt-1 font-mono text-lg font-semibold text-foreground">
                Bs {Math.round(litioTotal).toLocaleString("es-BO")}
              </p>
            </div>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            {difference > 0
              ? `Con estos datos, el litio podría representar un ahorro estimado de Bs ${Math.round(difference).toLocaleString("es-BO")} frente al plomo-ácido en ${years} años — no es una cifra garantizada, depende de tu uso real.`
              : difference < 0
              ? `Con estos datos, el plomo-ácido resulta más económico en ${years} años — depende mucho de tu uso real y del precio de litio que cotices.`
              : "Ambos escenarios resultan equivalentes con estos datos."}
          </p>
        </div>
      ) : (
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Ingresa el precio de ambas opciones para ver la comparación.
        </p>
      )}
    </div>
  );
}

export function LeadAcidVsLithium() {
  return (
    <section id="plomo-vs-litio" className="relative scroll-mt-28 py-28 lg:py-36">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Badge>Para Uso Particular</Badge>
          </div>
          <TextReveal
            as="h2"
            text="¿Sigues utilizando baterías de plomo?"
            className="mx-auto mt-5 justify-center text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            Descubre las ventajas de cambiar a litio — y también en qué
            casos el plomo-ácido sigue siendo una opción razonable. No
            todas las situaciones son iguales.
          </p>
        </div>

        <ScrollReveal className="mx-auto mt-14 max-w-4xl overflow-hidden rounded-2xl border border-foreground/10">
          <div className="hidden grid-cols-[1.2fr_1fr_1fr_1fr] gap-4 border-b border-foreground/10 bg-foreground/[0.03] px-5 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground sm:grid">
            <span>Factor</span>
            <span>Plomo-ácido</span>
            <span>Litio LiFePO4</span>
            <span>Ventaja</span>
          </div>
          {rows.map((row, i) => (
            <div
              key={row.factor}
              className={`grid grid-cols-1 gap-2 px-5 py-4 text-sm sm:grid-cols-[1.2fr_1fr_1fr_1fr] sm:gap-4 ${
                i % 2 === 1 ? "bg-foreground/[0.015]" : ""
              }`}
            >
              <span className="font-medium text-foreground">{row.factor}</span>
              <span className="flex items-start gap-1.5 text-muted-foreground">
                <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foreground/30" />
                {row.plomo}
              </span>
              <span className="flex items-start gap-1.5 text-muted-foreground">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-quantum-navy-light" />
                {row.litio}
              </span>
              <span>
                <span className={`inline-block rounded-full px-2.5 py-1 text-[0.65rem] font-medium ${advantageStyle[row.advantage]}`}>
                  {advantageLabel[row.advantage]}
                </span>
              </span>
            </div>
          ))}
        </ScrollReveal>

        <TcoCalculator />
      </div>
    </section>
  );
}
