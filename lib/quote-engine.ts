import { findClosestVoltageClass, findProductsByVoltage, wattHours } from "./assistant/battery-database";
import type { Application, BatteryProduct } from "./assistant/types";

export type QuoteApplication = Application | "Personalizada";
export type QuoteTechnology = "LiFePO4" | "NMC" | "No estoy seguro";

export interface QuoteInput {
  aplicacion: QuoteApplication;
  voltaje: number;
  ah: number;
  dimensiones?: string;
  tecnologia: QuoteTechnology;
  cantidad: number;
  uso?: string;
  tienePhoto: boolean;
}

export interface QuoteAlternative {
  product: BatteryProduct;
  meetsCapacity: boolean;
}

export interface QuoteResult {
  wh: number;
  alternatives: QuoteAlternative[];
  /** Set when no product exists at the exact requested voltage, so the
   * closest available voltage class was used instead. */
  closestVoltageUsed: number | null;
}

/**
 * Builds a preliminary quote from a visitor's self-reported specs — Wh
 * calculation plus up to 3 compatible catalog alternatives at the requested
 * (or closest available) voltage. Deliberately returns no price: this
 * project has no real price list wired in, so every result closes with a
 * WhatsApp CTA for a definitive, personalized quote instead of a guessed
 * number.
 */
export function buildQuote(input: QuoteInput): QuoteResult {
  const wh = wattHours(input.voltaje, input.ah);

  let candidates = findProductsByVoltage(input.voltaje);
  let closestVoltageUsed: number | null = null;
  if (candidates.length === 0) {
    const closest = findClosestVoltageClass(input.voltaje);
    candidates = findProductsByVoltage(closest);
    closestVoltageUsed = closest;
  }

  const alternatives: QuoteAlternative[] = [...candidates]
    .sort((a, b) => a.ah - b.ah)
    .slice(0, 3)
    .map((product) => ({ product, meetsCapacity: product.ah >= input.ah }));

  return { wh, alternatives, closestVoltageUsed };
}

export function buildQuoteWhatsAppMessage(input: QuoteInput, result: QuoteResult): string {
  const lines = [
    "Hola, quisiera una cotización para una batería de litio.",
    "",
    `Aplicación: ${input.aplicacion}`,
    `Voltaje: ${input.voltaje}V`,
    `Capacidad requerida: ${input.ah}Ah (${Math.round(result.wh).toLocaleString("es-BO")} Wh)`,
  ];

  if (input.dimensiones) {
    lines.push(`Dimensiones disponibles: ${input.dimensiones}`);
  }

  lines.push(`Tecnología preferida: ${input.tecnologia}`);
  lines.push(`Cantidad: ${input.cantidad}`);

  if (input.uso) {
    lines.push(`Uso que le daré: ${input.uso}`);
  }

  if (input.tienePhoto) {
    lines.push("", "📎 Tengo una foto de mi batería actual — la adjunto en este chat.");
  }

  lines.push("", "Quisiera recibir asesoría y una cotización personalizada.");
  return lines.join("\n");
}
