"use client";

import { useRef, useState } from "react";
import { Camera, X, MessageCircle, Forklift } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { buildWhatsAppLink } from "@/lib/assistant/whatsapp";

const TECH_OPTIONS = ["Plomo-ácido", "Litio", "No estoy seguro"];

export function FleetEvaluation() {
  const [empresa, setEmpresa] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [marcaModelo, setMarcaModelo] = useState("");
  const [voltaje, setVoltaje] = useState("");
  const [tecnologia, setTecnologia] = useState<string | null>(null);
  const [horas, setHoras] = useState("");
  const [turnos, setTurnos] = useState("");
  const [infoAdicional, setInfoAdicional] = useState("");
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoName(file.name);
      setPhotoDataUrl(typeof reader.result === "string" ? reader.result : null);
    };
    reader.readAsDataURL(file);
  }

  const message = [
    "Hola, quisiera solicitar una evaluación de mi flota de montacargas.",
    "",
    `Empresa: ${empresa || "(no especificado)"}`,
    `Cantidad de montacargas: ${cantidad || "(no especificado)"}`,
    `Marca y modelo: ${marcaModelo || "(no especificado)"}`,
    `Voltaje de baterías actuales: ${voltaje || "(no especificado)"}`,
    `Tecnología actual: ${tecnologia ?? "No especificado"}`,
    `Horas de operación diarias: ${horas || "(no especificado)"}`,
    `Cantidad de turnos: ${turnos || "(no especificado)"}`,
    infoAdicional ? `Información adicional: ${infoAdicional}` : null,
    photoDataUrl ? "📎 Tengo fotos de las baterías — las adjunto en este chat." : null,
    "",
    "Quisiera una evaluación técnica de mi flota, por favor.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="evaluacion-flota" className="relative scroll-mt-28 py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(0,191,255,0.08),transparent)]"
      />
      <div className="container relative">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Badge>Para Empresas con Flota</Badge>
          </div>
          <TextReveal
            as="h2"
            text="Solicitar evaluación de mi flota"
            className="mx-auto mt-5 justify-center text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            Cuéntanos sobre tu flota de montacargas u otros equipos
            eléctricos y un ingeniero evalúa el potencial de conversión a
            litio para tu operación específica.
          </p>
        </div>

        <ScrollReveal className="glass-strong relative mx-auto mt-12 max-w-2xl rounded-3xl p-6 sm:p-10">
          <div className="mb-5 flex items-center gap-2 text-quantum-navy-light">
            <Forklift className="h-4 w-4" />
            <span className="text-xs font-medium uppercase tracking-wide">Datos de tu flota</span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                Nombre de la empresa
              </label>
              <input
                type="text"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                Cantidad de montacargas
              </label>
              <input
                type="number"
                min={1}
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                Marca y modelo
              </label>
              <input
                type="text"
                placeholder="Ej: Toyota 8FBE20"
                value={marcaModelo}
                onChange={(e) => setMarcaModelo(e.target.value)}
                className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                Voltaje de baterías actuales
              </label>
              <input
                type="text"
                placeholder="Ej: 48V"
                value={voltaje}
                onChange={(e) => setVoltaje(e.target.value)}
                className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                Horas de operación diarias
              </label>
              <input
                type="number"
                min={0}
                max={24}
                value={horas}
                onChange={(e) => setHoras(e.target.value)}
                className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
              />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
                Cantidad de turnos
              </label>
              <input
                type="number"
                min={1}
                max={3}
                value={turnos}
                onChange={(e) => setTurnos(e.target.value)}
                className="w-full rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
              />
            </div>
          </div>

          <label className="mb-2 mt-5 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            Tecnología actual
          </label>
          <div className="flex flex-wrap gap-2">
            {TECH_OPTIONS.map((option) => (
              <button
                key={option}
                onClick={() => setTecnologia(option)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  tecnologia === option
                    ? "border-quantum-navy-light/60 bg-quantum-navy-light/10 text-foreground"
                    : "border-foreground/10 text-foreground/70 hover:border-primary/40"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <label className="mb-2 mt-5 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            Información adicional (opcional)
          </label>
          <textarea
            rows={3}
            placeholder="Ej: operamos en dos turnos y perdemos tiempo cambiando baterías a mitad de jornada"
            value={infoAdicional}
            onChange={(e) => setInfoAdicional(e.target.value)}
            className="mb-5 w-full resize-none rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
          />

          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            Fotografías de las baterías (opcional)
          </label>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
          {photoDataUrl ? (
            <div className="mb-2 flex items-center gap-3 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoDataUrl} alt="Vista previa" className="h-14 w-14 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-foreground">{photoName}</p>
                <p className="text-[0.65rem] text-muted-foreground">Lista para adjuntar en WhatsApp</p>
              </div>
              <button
                aria-label="Quitar foto"
                onClick={() => {
                  setPhotoName(null);
                  setPhotoDataUrl(null);
                }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/10 text-foreground/60 hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="mb-2 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-foreground/15 bg-foreground/[0.02] px-4 py-5 text-sm text-foreground/70 transition-colors hover:border-primary/40"
            >
              <Camera className="h-4 w-4 text-quantum-navy-light" />
              Adjuntar fotografía
            </button>
          )}

          <a
            href={buildWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            Enviar solicitud de evaluación
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
