"use client";

import { useMemo, useState } from "react";
import { BatteryCharging, MessageCircle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/motion/text-reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/scroll-reveal";
import { BATTERY_DATABASE, wattHours } from "@/lib/assistant/battery-database";
import type { Application, Chemistry } from "@/lib/assistant/types";
import { buildWhatsAppLink } from "@/lib/assistant/whatsapp";

const VOLTAGES = Array.from(new Set(BATTERY_DATABASE.map((p) => p.voltaje))).sort((a, b) => a - b);
const APPLICATIONS: Application[] = ["UPS", "Solar", "Industrial", "Montacargas", "Electromovilidad"];
const CHEMISTRIES: Chemistry[] = ["LiFePO4", "NMC"];

export function ProductCatalog() {
  const [voltaje, setVoltaje] = useState<number | "all">("all");
  const [aplicacion, setAplicacion] = useState<Application | "all">("all");
  const [tecnologia, setTecnologia] = useState<Chemistry | "all">("all");
  const [minAh, setMinAh] = useState(0);

  const filtered = useMemo(() => {
    return BATTERY_DATABASE.filter((p) => {
      if (voltaje !== "all" && p.voltaje !== voltaje) return false;
      if (aplicacion !== "all" && !p.aplicacion.includes(aplicacion)) return false;
      if (tecnologia !== "all" && p.tipoQuimico !== tecnologia) return false;
      if (p.ah < minAh) return false;
      return true;
    });
  }, [voltaje, aplicacion, tecnologia, minAh]);

  return (
    <section id="catalogo" className="relative scroll-mt-28 py-28 lg:py-36">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Badge>Catálogo de Baterías</Badge>
          </div>
          <TextReveal
            as="h2"
            text="Nuestras soluciones de litio, modelo por modelo"
            accentLastWords={1}
            className="mx-auto mt-5 justify-center text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-lg text-balance text-muted-foreground">
            Catálogo real de Quantum Batteries. Filtra por voltaje, capacidad,
            tecnología o aplicación para encontrar el modelo adecuado.
          </p>
        </div>

        {/* filters */}
        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-3">
          <select
            value={voltaje}
            onChange={(e) => setVoltaje(e.target.value === "all" ? "all" : Number(e.target.value))}
            className="rounded-full border border-foreground/10 bg-foreground/[0.02] px-4 py-2 text-xs font-medium text-foreground outline-none focus:border-primary/50"
          >
            <option value="all">Todos los voltajes</option>
            {VOLTAGES.map((v) => (
              <option key={v} value={v}>
                {v}V
              </option>
            ))}
          </select>

          <select
            value={aplicacion}
            onChange={(e) => setAplicacion(e.target.value as Application | "all")}
            className="rounded-full border border-foreground/10 bg-foreground/[0.02] px-4 py-2 text-xs font-medium text-foreground outline-none focus:border-primary/50"
          >
            <option value="all">Todas las aplicaciones</option>
            {APPLICATIONS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>

          <select
            value={tecnologia}
            onChange={(e) => setTecnologia(e.target.value as Chemistry | "all")}
            className="rounded-full border border-foreground/10 bg-foreground/[0.02] px-4 py-2 text-xs font-medium text-foreground outline-none focus:border-primary/50"
          >
            <option value="all">Toda tecnología</option>
            {CHEMISTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label className="flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.02] px-4 py-2 text-xs font-medium text-foreground">
            Mín. {minAh}Ah
            <input
              type="range"
              min={0}
              max={200}
              step={10}
              value={minAh}
              onChange={(e) => setMinAh(Number(e.target.value))}
              className="w-20 accent-[#00BFFF]"
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <p className="mx-auto mt-16 max-w-md text-center text-sm text-muted-foreground">
            Ningún modelo de catálogo coincide con esos filtros — cuéntanos tu
            caso y diseñamos un pack a medida.
          </p>
        ) : (
          <StaggerGroup className="mx-auto mt-14 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => {
              const wh = wattHours(product.voltaje, product.ah);
              return (
                <StaggerItem key={product.id}>
                  <div className="flex h-full flex-col rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-foreground/10 bg-gradient-to-br from-quantum-navy/30 to-quantum-navy-light/20 text-quantum-navy-light">
                        <BatteryCharging className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className="rounded-full border border-quantum-navy-light/20 bg-quantum-navy-light/[0.06] px-2.5 py-1 text-[0.65rem] font-medium text-quantum-navy-light">
                        {product.tipoQuimico}
                      </span>
                    </div>

                    <h3 className="mt-4 font-mono text-base font-semibold text-foreground">
                      {product.modelo}
                    </h3>

                    <dl className="mt-4 space-y-2 border-t border-foreground/10 pt-4 text-xs">
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Voltaje / Capacidad</dt>
                        <dd className="font-medium text-foreground">{product.voltaje}V · {product.ah}Ah</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Energía</dt>
                        <dd className="font-medium text-foreground">{wh.toLocaleString("es-BO")} Wh</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Dimensiones</dt>
                        <dd className="font-medium text-foreground">{product.dimensiones}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Peso</dt>
                        <dd className="font-medium text-foreground">{product.peso} kg</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Ciclos de vida</dt>
                        <dd className="font-medium text-foreground">{product.ciclosVida.toLocaleString("es-BO")}</dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {product.aplicacion.map((a) => (
                        <span key={a} className="rounded-full border border-foreground/10 px-2 py-0.5 text-[0.6rem] text-foreground/60">
                          {a}
                        </span>
                      ))}
                    </div>

                    <a
                      href={buildWhatsAppLink(
                        `Hola, me interesa el modelo ${product.modelo} (${product.voltaje}V · ${product.ah}Ah). Quisiera una cotización.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex items-center justify-center gap-2 rounded-full border border-foreground/10 py-2.5 text-xs font-medium text-foreground/80 transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Cotizar este modelo
                    </a>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        )}

        <p className="mx-auto mt-10 max-w-xl text-center text-[0.7rem] leading-relaxed text-foreground/40">
          Especificaciones del catálogo real de Quantum Batteries. La
          disponibilidad inmediata de cada modelo se confirma al cotizar —
          no se muestra aquí para evitar información desactualizada.
        </p>
      </div>
    </section>
  );
}
