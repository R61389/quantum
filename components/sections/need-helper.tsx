"use client";

import { useRef, useState } from "react";
import { Camera, X, MapPin, MessageCircle, Lightbulb } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { buildWhatsAppLink } from "@/lib/assistant/whatsapp";

const EQUIPMENT_OPTIONS = [
  "Montacargas",
  "Energía Solar",
  "Sistema UPS",
  "Electromovilidad",
  "Maquinaria Industrial",
  "Otro / No estoy seguro",
];

export function NeedHelper() {
  const [necesidad, setNecesidad] = useState("");
  const [equipo, setEquipo] = useState<string | null>(null);
  const [ubicacion, setUbicacion] = useState("");
  const [especificaciones, setEspecificaciones] = useState("");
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
    "Hola, tengo una necesidad y quisiera asesoramiento de Quantum Batteries.",
    "",
    `Qué necesito: ${necesidad || "(no especificado todavía)"}`,
    `Equipo o aplicación: ${equipo ?? "No especificado"}`,
    ubicacion ? `Ubicación: ${ubicacion}` : null,
    `Especificaciones que conozco: ${especificaciones || "No tengo datos técnicos — necesito orientación"}`,
    photoDataUrl ? "📎 Tengo una foto — la adjunto en este chat." : null,
    "",
    "Quisiera que un ingeniero me ayude a encontrar la solución adecuada.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="que-necesitas" className="relative scroll-mt-28 py-28 lg:py-36">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Badge>Asesoría sin Tecnicismos</Badge>
          </div>
          <TextReveal
            as="h2"
            text="Tú tienes la necesidad. Nosotros encontramos la solución."
            className="mx-auto mt-5 justify-center text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          />
          <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
            No necesitas conocer las especificaciones técnicas de una
            batería. Cuéntanos qué equipo utilizas, qué necesitas alimentar o
            qué problema estás intentando resolver — nuestro equipo de
            ingeniería encuentra la solución adecuada.
          </p>
        </div>

        <ScrollReveal className="glass-strong relative mx-auto mt-12 max-w-2xl rounded-3xl p-6 sm:p-10">
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-quantum-navy-light/20 bg-quantum-navy-light/[0.06] p-4">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-quantum-navy-light" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              Escribe con tus propias palabras — no hace falta que sepas
              voltajes ni amperios. Mientras más nos cuentes, mejor te
              podemos ayudar.
            </p>
          </div>

          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            ¿Qué necesitas?
          </label>
          <textarea
            rows={3}
            placeholder="Ej: se me descarga muy rápido la batería de mi montacargas y ya no aguanta el turno completo"
            value={necesidad}
            onChange={(e) => setNecesidad(e.target.value)}
            className="mb-5 w-full resize-none rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
          />

          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            ¿Qué equipo o aplicación es?
          </label>
          <div className="mb-5 flex flex-wrap gap-2">
            {EQUIPMENT_OPTIONS.map((option) => (
              <button
                key={option}
                onClick={() => setEquipo(option)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  equipo === option
                    ? "border-quantum-navy-light/60 bg-quantum-navy-light/10 text-foreground"
                    : "border-foreground/10 text-foreground/70 hover:border-primary/40"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            Ubicación
          </label>
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3">
            <MapPin className="h-4 w-4 shrink-0 text-quantum-navy-light" />
            <input
              type="text"
              placeholder="Ciudad o departamento"
              value={ubicacion}
              onChange={(e) => setUbicacion(e.target.value)}
              className="w-full bg-transparent text-sm text-foreground outline-none"
            />
          </div>

          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            Especificaciones que conozcas (opcional)
          </label>
          <textarea
            rows={2}
            placeholder="Ej: 24V, no sé la capacidad exacta"
            value={especificaciones}
            onChange={(e) => setEspecificaciones(e.target.value)}
            className="mb-5 w-full resize-none rounded-xl border border-foreground/10 bg-foreground/[0.02] px-4 py-3 text-sm text-foreground outline-none focus:border-primary/50"
          />

          <label className="mb-2 block text-xs font-medium uppercase tracking-wide text-quantum-navy-light">
            Fotografía (opcional)
          </label>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
          {photoDataUrl ? (
            <div className="mb-6 flex items-center gap-3 rounded-xl border border-foreground/10 bg-foreground/[0.02] p-3">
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
              className="mb-6 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-foreground/15 bg-foreground/[0.02] px-4 py-5 text-sm text-foreground/70 transition-colors hover:border-primary/40"
            >
              <Camera className="h-4 w-4 text-quantum-navy-light" />
              Adjuntar fotografía
            </button>
          )}

          <a
            href={buildWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
            Solicitar asesoramiento
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
