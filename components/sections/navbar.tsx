"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

import { MagneticButton } from "@/components/motion/magnetic-button";
import { WhatsAppIcon } from "@/components/assistant/whatsapp-icon";
import { buildWhatsAppLink } from "@/lib/assistant/whatsapp";

interface NavItem {
  label: string;
  href: string;
}

interface NavGroup {
  label: string;
  href?: string;
  items?: NavItem[];
}

const navGroups: NavGroup[] = [
  { label: "Inicio", href: "#top" },
  {
    label: "Soluciones",
    items: [
      { label: "Industrial y Montacargas", href: "#industrial" },
      { label: "Plomo vs Litio", href: "#plomo-vs-litio" },
      { label: "Soluciones Personalizadas", href: "#soluciones" },
    ],
  },
  {
    label: "Productos",
    items: [
      { label: "Catálogo de Baterías", href: "#catalogo" },
      { label: "Cotizador", href: "#cotizador" },
    ],
  },
  {
    label: "Soporte",
    items: [
      { label: "Soporte en Bolivia", href: "#soporte-bolivia" },
      { label: "Garantía y Acompañamiento", href: "#garantia" },
      { label: "Preguntas Frecuentes", href: "#faq" },
    ],
  },
  {
    label: "Empresa",
    items: [
      { label: "Evaluación de Flota", href: "#evaluacion-flota" },
      { label: "Reciclaje", href: "#reciclaje" },
      { label: "Nuestro Proceso", href: "#proceso" },
    ],
  },
  { label: "Contacto", href: "#contacto" },
];

const WHATSAPP_CTA_MESSAGE =
  "Hola, quisiera solicitar una cotización de baterías de litio de Quantum Batteries.";

function QuantumMark() {
  return (
    <span className="relative flex h-10 w-12 shrink-0 items-center justify-center">
      <Image
        src="/images/brand/quantum-icon.png"
        alt="Quantum Batteries"
        width={807}
        height={481}
        className="h-full w-full object-contain"
        priority
      />
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    }
    document.addEventListener("click", onClickOutside);
    return () => document.removeEventListener("click", onClickOutside);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container">
        <div
          className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong" : "bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2.5">
            <QuantumMark />
            <span className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-foreground">
                QUANTUM <span className="text-quantum-cyan">BATTERIES</span>
              </span>
              <span className="block text-[0.6rem] font-medium uppercase tracking-[0.3em] text-foreground/40">
                Bolivia
              </span>
            </span>
          </a>

          <nav ref={navRef} className="hidden items-center gap-1 lg:flex">
            {navGroups.map((group) => (
              <div key={group.label} className="relative">
                {group.href ? (
                  <a
                    href={group.href}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      group.label === "Inicio"
                        ? "text-quantum-cyan"
                        : "text-foreground/65 hover:text-foreground"
                    }`}
                  >
                    {group.label}
                    {group.label === "Inicio" && (
                      <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-quantum-cyan" />
                    )}
                  </a>
                ) : (
                  <button
                    onClick={() => setOpenGroup((g) => (g === group.label ? null : group.label))}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground/65 transition-colors hover:text-foreground"
                  >
                    {group.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        openGroup === group.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                )}

                <AnimatePresence>
                  {group.items && openGroup === group.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="glass-strong absolute left-0 top-full mt-2 w-60 rounded-2xl p-2"
                    >
                      {group.items.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenGroup(null)}
                          className="block rounded-xl px-3 py-2.5 text-sm text-foreground/75 transition-colors hover:bg-foreground/5 hover:text-foreground"
                        >
                          {item.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="hidden lg:block">
            <MagneticButton>
              <a
                href={buildWhatsAppLink(WHATSAPP_CTA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
            </MagneticButton>
          </div>

          <button
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
            className="rounded-lg border border-foreground/10 p-2 text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="container overflow-hidden lg:hidden"
          >
            <div className="glass-strong mt-2 flex flex-col gap-1 rounded-2xl p-4">
              {navGroups.flatMap((group) =>
                group.href
                  ? [{ label: group.label, href: group.href }]
                  : group.items ?? []
              ).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-foreground/75 hover:bg-foreground/5 hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={buildWhatsAppLink(WHATSAPP_CTA_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
