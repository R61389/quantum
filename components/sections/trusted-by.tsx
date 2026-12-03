import Image from "next/image";

const clients = [
  { src: "/images/logos/pil.png", alt: "Pil Andina", width: 90, height: 57 },
  { src: "/images/logos/coca-cola.png", alt: "Coca-Cola", width: 56, height: 56 },
];

export function TrustedBy() {
  return (
    <section id="trusted-by" className="relative scroll-mt-28 border-y border-foreground/10 py-12">
      <div className="container flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="/images/logos/hecho-en-bolivia.png"
            alt="Sello Hecho en Bolivia"
            width={56}
            height={56}
            className="shrink-0"
          />
          <div>
            <p className="text-sm font-semibold text-foreground">Fabricado en Bolivia</p>
            <p className="text-xs text-muted-foreground">Ingeniería y ensamblaje nacional</p>
          </div>
        </div>

        <div className="hidden h-10 w-px bg-foreground/10 lg:block" />

        <div className="flex flex-col items-center gap-4 lg:items-end">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/40">
            Empresas que confían en nosotros
          </p>
          <div className="flex items-center gap-6">
            {clients.map((client) => (
              <div
                key={client.alt}
                className="flex h-16 w-24 items-center justify-center rounded-xl bg-white/95 p-3"
              >
                <Image
                  src={client.src}
                  alt={client.alt}
                  width={client.width}
                  height={client.height}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
