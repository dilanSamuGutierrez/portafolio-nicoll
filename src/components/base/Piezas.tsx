"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { enlaceWhatsApp } from "@/datos/contacto";

// Texto que rueda al hover
export function TextoRoll({ texto }: { texto: string }) {
  return (
    <span className="relative inline-grid h-[1.25em] overflow-hidden leading-[1.25]">
      <span className="[grid-area:1/1] transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:-translate-y-full">{texto}</span>
      <span aria-hidden className="[grid-area:1/1] translate-y-full transition-transform duration-500 ease-[cubic-bezier(.65,0,.35,1)] group-hover:translate-y-0">{texto}</span>
    </span>
  );
}

type Variante = "azul" | "blanco" | "rosa";
const fondos: Record<Variante, string> = {
  azul: "bg-azul text-white",
  blanco: "bg-papel text-tinta shadow-[0_10px_30px_-18px_rgb(18_23_54/.35)]",
  rosa: "bg-rosa text-azul",
};
const circulos: Record<Variante, string> = {
  azul: "bg-rosa text-azul",
  blanco: "bg-azul text-white",
  rosa: "bg-azul text-white",
};

// Botón píldora con círculo y flecha (Relab "Schedule a Call")
export function Boton({ href, texto, variante = "azul", externo = false, descargar = false, className, icono }:
  { href: string; texto: string; variante?: Variante; externo?: boolean; descargar?: boolean; className?: string; icono?: React.ReactNode }) {
  return (
    <a href={href} {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(descargar ? { download: "" } : {})}
      className={`group inline-flex items-center gap-4 rounded-full py-1.5 pl-6 pr-1.5 text-[15px] font-semibold transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azul-vivo ${fondos[variante]} ${className ?? ""}`}>
      <TextoRoll texto={texto} />
      <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-500 ${icono ? "group-hover:translate-y-0.5" : "group-hover:rotate-45"} ${circulos[variante]}`}>
        {icono ?? <ArrowUpRight size={17} strokeWidth={2.2} />}
      </span>
      {externo && <span className="sr-only">(abre en otra pestaña)</span>}
    </a>
  );
}

// Etiqueta con información real (dato, herramienta, estado)
export function Chip({ children, tono = "claro", className }: { children: React.ReactNode; tono?: "claro" | "oscuro" | "rosa"; className?: string }) {
  const t = { claro: "border border-linea bg-papel text-tinta", oscuro: "border border-white/15 bg-white/5 text-white/85", rosa: "bg-rosa-suave text-azul" }[tono];
  return <span className={`inline-flex w-max items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium ${t} ${className ?? ""}`}>{children}</span>;
}

// Índice de sección al estilo Infloria: "(02) Áreas"
export function Indice({ n, texto, oscuro = false }: { n: string; texto: string; oscuro?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[.12em] ${oscuro ? "border-white/15 text-white/75" : "border-linea bg-papel text-suave"}`}>
      <i className="size-1.5 rounded-full bg-azul-vivo" />({n}) {texto}
    </span>
  );
}

export function Marca({ className }: { className?: string }) {
  return (
    <span className={`text-[22px] font-semibold tracking-[-.05em] ${className ?? ""}`}>
      nicoll<em className="font-serif font-normal italic text-azul-vivo">.</em>herrera
    </span>
  );
}

const enlaces = [
  { texto: "Perfil", href: "#perfil" },
  { texto: "Experiencia", href: "#experiencia" },
  { texto: "Proyectos", href: "#proyectos" },
  { texto: "Herramientas", href: "#herramientas" },
];

// Nav en píldora blanca (Relab) con menú móvil
export function Nav() {
  const [abierto, setAbierto] = useState(false);
  const [bajo, setBajo] = useState(false);
  useEffect(() => {
    const revisar = () => setBajo(scrollY > 40);
    revisar(); addEventListener("scroll", revisar, { passive: true });
    return () => removeEventListener("scroll", revisar);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.menu = abierto ? "abierto" : "";
    if (!abierto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [abierto]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-4">
      <div className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 rounded-full bg-papel/85 py-2 pl-6 pr-2 backdrop-blur-xl transition-shadow duration-500 ${bajo ? "shadow-[0_14px_40px_-24px_rgb(18_23_54/.45)]" : ""}`}>
        <a href="#inicio" aria-label="Nicoll Herrera, ir al inicio"><Marca /></a>
        <nav aria-label="Principal" className="hidden gap-8 text-[15px] font-medium text-tinta/80 lg:flex">
          {enlaces.map((e) => <a key={e.href} href={e.href} className="group hover:text-tinta"><TextoRoll texto={e.texto} /></a>)}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block"><Boton href={enlaceWhatsApp()} externo texto="Contactar" /></span>
          <button type="button" aria-label={abierto ? "Cerrar menú" : "Abrir menú"} aria-expanded={abierto} aria-controls="menu-movil"
            onClick={() => setAbierto(!abierto)} className="grid size-12 place-items-center rounded-full bg-fondo lg:hidden">
            {abierto ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <div id="menu-movil" hidden={!abierto} className="mx-auto mt-2 max-w-[1280px] rounded-[28px] bg-papel p-6 shadow-[0_30px_60px_-30px_rgb(18_23_54/.5)] lg:hidden">
        <nav aria-label="Móvil" className="grid gap-1">
          {enlaces.map((e) => (
            <a key={e.href} href={e.href} onClick={() => setAbierto(false)} className="border-b border-linea py-3 text-2xl font-semibold tracking-[-.03em]">{e.texto}</a>
          ))}
        </nav>
        <Boton href={enlaceWhatsApp()} externo texto="Contactar por WhatsApp" className="mt-6" />
      </div>
    </header>
  );
}
