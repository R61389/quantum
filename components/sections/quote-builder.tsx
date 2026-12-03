"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Sun,
  Forklift,
  Car,
  SlidersHorizontal,
  BatteryCharging,
  Factory,
  ChevronRight,
  ChevronLeft,
  Camera,
  X,
  MessageCircle,
  TrendingUp,
  RotateCcw,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";
import { buildQuote, buildQuoteWhatsAppMessage, type QuoteApplication, type QuoteTechnology } from "@/lib/quote-engine";
import { buildWhatsAppLink } from "@/lib/assistant/whatsapp";

const APPLICATIONS: { value: QuoteApplication; icon: typeof Sun; label: string }[] = [
  { value: "UPS", icon: BatteryCharging, label: "Sistema UPS" },
  { value: "Solar", icon: Sun, label: "Energía Solar" },
  { value: "Industrial", icon: Factory, label: "Industrial" },
  { value: "Montacargas", icon: Forklift, label: "Montacargas" },
  { value: "Electromovilidad", icon: Car, label: "Electromovilidad" },
  { value: "Personalizada", icon: SlidersHorizontal, label: "Otra / Personalizada" },
];

const VOLTAGE_PRESETS = [12, 24, 36, 48, 60, 72];
const TECHNOLOGIES: { value: QuoteTechnology; label: string }[] = [
  { value: "LiFePO4", label: "LiFePO4" },
  { value: "NMC", label: "NMC" },
  { value: "No estoy seguro", label: "No estoy seguro" },
];

const TOTAL_STEPS = 5;

interface WizardState {
  aplicacion: QuoteApplication | null;
  voltaje: string;
  ah: string;
  dimensiones: string;
  tecnologia: QuoteTechnology | null;
  cantidad: string;
  uso: string;
  photoName: string | null;
  photoDataUrl: string | null;
}

const INITIAL_STATE: WizardState = {
  aplicacion: null,
  voltaje: "",
  ah: "",
  dimensiones: "",
  tecnologia: null,
  cantidad: "1",
  uso: "",
  photoName: null,
  photoDataUrl: null,
};

export function QuoteBuilder() {
  const [step, setStep] = useState(0); // 0..TOTAL_STEPS-1, TOTAL_STEPS = resultados
  const [state, setState] = useState<WizardState>(INITIAL_STATE);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const patch = (p: Partial<WizardState>) => setState((s) => ({ ...s, ...p }));

  const canAdvance = [
    Boolean(state.aplicacion),
    Boolean(state.voltaje) && Boolean(state.ah),
    true, // dimensiones + tecnología: tecnología required, dimensiones optional
    true, // cantidad + uso: cantidad has a default
    true, // foto: optional
  ][step];

  const techValid = step !== 2 || Boolean(state.tecnologia);

  function next() {
    if (step < TOTAL_STEPS - 1) setStep((s) => s + 1);
    else setStep(TOTAL_STEPS); // show results
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  function reset() {
    setState(INITIAL_STATE);
    setStep(0);
  }

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      patch({ photoName: file.name, photoDataUrl: typeof reader.result === "string" ? reader.result : null });
    };
    reader.readAsDataURL(file);
  }

  const showResults = step === TOTAL_STEPS;

  const parsedInput = {
    aplicacion: state.aplicacion ?? "Personalizada",
    voltaje: Number(state.voltaje) || 0,
    ah: Number(state.ah) || 0,
    dimensiones: state.dimensiones || undefined,
    tecnologia: state.tecnologia ?? "No estoy seguro",
    cantidad: Number(state.cantidad) || 1,
    uso: state.uso || undefined,
    tienePhoto: Boolean(state.photoDataUrl),
  };

  const result = showResults ? buildQuote(parsedInput) : null;

  return (
    <section id="cotizador" className="relative scroll-mt-28 overflow-hidden py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(73,104,162,0.14),transparent)]"
      />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Badge>Cotiza tu Propia Batería</Badge>
          </div>
          <TextReveal
            as="h2"
            text="Cuéntanos qué necesitas, nosotros calculamos el resto"
            accentLastWords={1}
            className="mx-auto mt-5 justify-center text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-lg text-balance text-muted-foreground">
            No necesitas conocimientos técnicos. Responde algunas preguntas
            simples y te mostramos las alternativas de litio compatibles.
          </p>
        </div>

        <div className="glass-strong relative mx-auto mt-12 max-w-2xl rounded-3xl p-6 sm:p-10">
          {!showResults && (
            <div className="mb-6 flex items-center gap-1.5">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1 flex-1 rounded-full ${i <= step ? "bg-quantum-navy-light" : "bg-foreground/10"}`}
                />
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={showResults ? "results" : step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3 }}
            >
              {step === 0 && !showResults && (
                <div>
                  <p className="mb-4 text-sm font-medium text-foreground">
                    ¿Para qué aplicación necesitas la batería?
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {APPLICATIONS.map(({ value, icon: Icon, label }) => (
                      <button
                        key={value}
                        onClick={() => {
                          patch({ aplicacion: value });
                          next();
                        }}
                        className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-5 text-center text-sm transition-colors ${
                          state.aplicacion === value
                            ? "border-quantum-navy-light/60 bg-quantum-navy-light/10 text-foreground"
                            : "border-foreground/10 bg-foreground/[0.02] text-foreground/85 hover:border-primary/40 hover:bg-foreground/[0.05]"
                        }`}
                      >
                        <Icon className="h-5 w-5 text-quantum-navy-light" strokeWidth={1.75} />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && !showResults && (
                <div>
                  <p className="mb-1 text-sm font-medium text-foreground">
                    ¿Qué voltaje y capacidad necesitas?
                  </p>
                  <p className="mb-4 text-xs text-muted-foreground">
                    Si no lo sabes con exactitud, usa el dato que aparece en tu batería actual.
                  </p>

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                    Voltaje (V)
                  </label>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {VOLTAGE_PRESETS.map((v) => (
                      <button
                        key={v}
                        onClick={() => patch({ voltaje: String(v) })}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          state.voltaje === String(v)
                            ? "border-quantum-navy-light/60 bg-quantum-navy-light/10 text-foreground"
                            : "border-foreground/10 text-foreground/70 hover:border-primary/40"
                        }`}
                      >
                        {v}V
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="Otro voltaje (V)"
                    value={state.voltaje}
                    onChange={(e) => patch({ voltaje: e.target.value })}
                    className="mb-5 w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
                  />

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                    Capacidad requerida (Ah)
                  </label>
                  <input
                    type="number"
                    inputMode="decimal"
                    placeholder="Ej: 100"
                    value={state.ah}
                    onChange={(e) => patch({ ah: e.target.value })}
                    className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
                  />
                </div>
              )}

              {step === 2 && !showResults && (
                <div>
                  <p className="mb-4 text-sm font-medium text-foreground">
                    Dimensiones disponibles y tecnología
                  </p>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                    Dimensiones disponibles (opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: 330 x 172 x 220 mm"
                    value={state.dimensiones}
                    onChange={(e) => patch({ dimensiones: e.target.value })}
                    className="mb-5 w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
                  />

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                    Tipo de tecnología
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TECHNOLOGIES.map(({ value, label }) => (
                      <button
                        key={value}
                        onClick={() => patch({ tecnologia: value })}
                        className={`rounded-xl border px-2 py-3 text-xs font-medium transition-colors ${
                          state.tecnologia === value
                            ? "border-quantum-navy-light/60 bg-quantum-navy-light/10 text-foreground"
                            : "border-foreground/10 text-foreground/70 hover:border-primary/40"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && !showResults && (
                <div>
                  <p className="mb-4 text-sm font-medium text-foreground">
                    Cantidad y uso que le darás
                  </p>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                    Cantidad de baterías
                  </label>
                  <input
                    type="number"
                    min={1}
                    inputMode="numeric"
                    value={state.cantidad}
                    onChange={(e) => patch({ cantidad: e.target.value })}
                    className="mb-5 w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
                  />

                  <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                    ¿Qué uso le darás? (opcional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Ej: reemplazo de batería de montacargas que usamos todos los días en dos turnos"
                    value={state.uso}
                    onChange={(e) => patch({ uso: e.target.value })}
                    className="w-full resize-none rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
                  />
                </div>
              )}

              {step === 4 && !showResults && (
                <div>
                  <p className="mb-1 text-sm font-medium text-foreground">
                    ¿Tienes una foto de tu batería actual?
                  </p>
                  <p className="mb-4 text-xs text-muted-foreground">
                    Opcional — nos ayuda a identificarla mejor. La foto se
                    queda en tu navegador; la adjuntas tú mismo al abrir
                    WhatsApp en el siguiente paso.
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhoto}
                    className="hidden"
                  />

                  {state.photoDataUrl ? (
                    <div className="flex items-center gap-3 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={state.photoDataUrl}
                        alt="Vista previa de la batería actual"
                        className="h-14 w-14 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-foreground">{state.photoName}</p>
                        <p className="text-[0.65rem] text-muted-foreground">Lista para adjuntar en WhatsApp</p>
                      </div>
                      <button
                        aria-label="Quitar foto"
                        onClick={() => patch({ photoName: null, photoDataUrl: null })}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/10 text-foreground/60 hover:text-foreground"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-foreground/15 bg-foreground/[0.02] px-4 py-8 text-sm text-foreground/70 transition-colors hover:border-primary/40"
                    >
                      <Camera className="h-5 w-5 text-quantum-navy-light" />
                      Seleccionar foto
                    </button>
                  )}
                </div>
              )}

              {showResults && result && (
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Esto es lo que encontramos para ti
                  </h3>

                  <div className="mt-4 space-y-2 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Aplicación</span>
                      <span className="font-medium text-foreground">{parsedInput.aplicacion}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Voltaje / Capacidad</span>
                      <span className="font-medium text-foreground">
                        {parsedInput.voltaje}V · {parsedInput.ah}Ah
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Energía (Wh)</span>
                      <span className="font-medium text-foreground">
                        {Math.round(result.wh).toLocaleString("es-BO")} Wh
                      </span>
                    </div>
                    {parsedInput.dimensiones && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dimensiones</span>
                        <span className="font-medium text-foreground">{parsedInput.dimensiones}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tecnología</span>
                      <span className="font-medium text-foreground">{parsedInput.tecnologia}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cantidad</span>
                      <span className="font-medium text-foreground">{parsedInput.cantidad}</span>
                    </div>
                  </div>

                  <p className="mt-5 text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                    Alternativas compatibles
                  </p>
                  {result.closestVoltageUsed && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      No tenemos un producto exacto a {parsedInput.voltaje}V en catálogo —
                      te mostramos las opciones más cercanas, a {result.closestVoltageUsed}V.
                    </p>
                  )}

                  {result.alternatives.length === 0 ? (
                    <div className="mt-3 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4 text-sm text-muted-foreground">
                      No encontramos una alternativa de catálogo cercana — nuestro
                      equipo puede diseñar un pack a medida para tu caso.
                    </div>
                  ) : (
                    <div className="mt-3 space-y-2">
                      {result.alternatives.map(({ product, meetsCapacity }) => (
                        <div
                          key={product.id}
                          className="flex items-center justify-between rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4"
                        >
                          <div>
                            <p className="text-sm font-semibold text-foreground">{product.modelo}</p>
                            <p className="text-xs text-muted-foreground">
                              {product.voltaje}V · {product.ah}Ah · {product.ciclosVida.toLocaleString("es-BO")} ciclos
                            </p>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-1 text-[0.65rem] font-medium ${
                              meetsCapacity
                                ? "bg-emerald-400/10 text-emerald-400"
                                : "bg-amber-400/10 text-amber-400"
                            }`}
                          >
                            {meetsCapacity ? "Cumple tu capacidad" : "Mayor capacidad disponible"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-quantum-navy-light/20 bg-quantum-navy-light/[0.06] p-4">
                    <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-quantum-navy-light" />
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      El precio final depende de disponibilidad, BMS y configuración
                      exacta — por eso no mostramos un precio estimado aquí. Un
                      ingeniero te confirma el costo real en minutos por WhatsApp.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href={buildWhatsAppLink(buildQuoteWhatsAppMessage(parsedInput, result))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Solicitar cotización definitiva por WhatsApp
                    </a>
                    <button
                      onClick={reset}
                      className="flex items-center justify-center gap-1.5 rounded-full border border-foreground/10 px-5 py-3 text-sm text-foreground/60 hover:text-foreground"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Empezar de nuevo
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {!showResults && step !== 0 && (
            <div className="mt-6 flex items-center justify-between border-t border-foreground/10 pt-5">
              <button
                onClick={back}
                className="flex items-center gap-1 text-sm text-foreground/60 hover:text-foreground"
              >
                <ChevronLeft className="h-4 w-4" />
                Atrás
              </button>
              <Button
                size="sm"
                disabled={!canAdvance || !techValid}
                onClick={next}
              >
                {step === TOTAL_STEPS - 1 ? "Ver resultados" : "Siguiente"}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
