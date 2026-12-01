"use client";
import { AppWindow, ChartColumn, Cctv, Headset, Mail, Network, Workflow } from "lucide-react";
import { Boton, Indice, Marca } from "@/components/base/Piezas";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { contacto, enlaceWhatsApp } from "@/datos/contacto";
import { idiomas } from "@/datos/perfil";

const orbita = [
  { icono: Headset, nombre: "Soporte L2" },
  { icono: Workflow, nombre: "Power Automate" },
  { icono: Network, nombre: "TCP/IP" },
  { icono: AppWindow, nombre: "Power Apps" },
  { icono: Cctv, nombre: "Hik-Connect" },
  { icono: ChartColumn, nombre: "Power BI" },
];

// CTA con anillos y órbita (Infloria) sobre un panel azul (Relab)
export function Contacto() {
  return (
    <section id="contacto" aria-labelledby="titulo-contacto" className="mt-[clamp(90px,11vw,170px)] px-2 md:px-3">
      <div className="relative isolate grid min-h-[min(860px,100svh)] place-items-center overflow-hidden rounded-[36px] bg-gradient-to-b from-azul to-[#26367f] px-5 py-28 text-white md:rounded-[44px]">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[min(1040px,190vw)] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inset-0 rounded-full border border-white/10" />
          <span className="absolute inset-[9%] rounded-full border border-dashed border-white/15" />
          <span className="absolute inset-[22%] rounded-full border border-rosa/50" />
          <span className="absolute inset-[34%] rounded-full bg-white/[.03]" />
          <div className="orbita absolute inset-[9%]">
            {orbita.map(({ icono: Icono, nombre }, i) => {
              const angulo = (i / orbita.length) * Math.PI * 2 - Math.PI / 4;
              return (
                <span key={nombre} className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${50 + 50 * Math.cos(angulo)}%`, top: `${50 + 50 * Math.sin(angulo)}%` }}>
                  <span className="orbita-icono grid justify-items-center gap-2">
                    <span className={`grid size-[clamp(56px,6vw,84px)] place-items-center rounded-full shadow-[0_20px_40px_-20px_rgb(0_0_0/.5)] ${i % 2 ? "bg-rosa text-azul" : "bg-papel text-azul"}`}>
                      <Icono className="size-[38%]" />
                    </span>
                    <span className="whitespace-nowrap rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium backdrop-blur">{nombre}</span>
                  </span>
                </span>
              );
            })}
          </div>
        </div>

        <div className="max-w-[640px] text-center">
          <Indice n="05" texto="Contacto" oscuro />
          <Lineas id="titulo-contacto" className="mezcla mt-6 text-[clamp(36px,5vw,68px)] font-semibold leading-[1] tracking-[-.045em] [&_em]:text-rosa">
            ¿Buscas a alguien para tu mesa de servicio que también <em>automatice</em>?
          </Lineas>
          <Subir>
            <p className="mx-auto mt-6 max-w-[44ch] text-[17px] leading-relaxed text-white/75">
              Estoy abierta a vacantes de soporte TI nivel 1 y 2, automatización con Power Platform y soporte en seguridad electrónica. Escríbeme por WhatsApp o al correo.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Boton href={enlaceWhatsApp()} externo texto="Contactar por WhatsApp" variante="rosa" />
              <Boton href={`mailto:${contacto.correo}`} texto={contacto.correo} variante="blanco" icono={<Mail size={17} />} className="!text-[14px]" />
            </div>
          </Subir>
        </div>
      </div>
    </section>
  );
}

const navegacion = [
  { texto: "Perfil", href: "#perfil" },
  { texto: "Experiencia", href: "#experiencia" },
  { texto: "Proyectos", href: "#proyectos" },
  { texto: "Herramientas", href: "#herramientas" },
];

// Pie como panel blanco (Relab)
export function Pie() {
  return (
    <footer className="px-2 pb-24 pt-3 md:px-3 md:pb-3">
      <div className="rounded-[36px] bg-papel px-[max(20px,4vw)] pb-8 pt-14 md:rounded-[44px]">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <Marca className="!text-[clamp(44px,7vw,104px)] leading-none" />
            <p className="mezcla max-w-[20ch] text-[clamp(24px,2.4vw,34px)] font-semibold leading-[1.05] tracking-[-.04em] [&_em]:text-azul-vivo">
              Lista para sumar a tu equipo de <em>soporte TI</em>.
            </p>
          </div>
          <div className="mt-12 grid gap-10 border-t border-linea pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[.12em] text-suave">Contacto</h2>
              <a href={`mailto:${contacto.correo}`} className="mt-3 block text-[19px] font-semibold tracking-[-.02em] hover:text-azul-vivo">{contacto.correo}</a>
              <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer" className="mt-1 block text-[19px] font-semibold tracking-[-.02em] hover:text-azul-vivo">
                WhatsApp {contacto.telefonoVisible}<span className="sr-only"> (abre en otra pestaña)</span>
              </a>
            </div>
            <nav aria-label="Pie de página">
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[.12em] text-suave">Secciones</h2>
              <ul className="mt-3 grid gap-1.5 text-[15px]">
                {navegacion.map((n) => <li key={n.href}><a href={n.href} className="hover:text-azul-vivo">{n.texto}</a></li>)}
              </ul>
            </nav>
            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[.12em] text-suave">Idiomas</h2>
              <p className="mt-3 text-[15px]">{idiomas}</p>
            </div>
            <div>
              <h2 className="font-mono text-[11px] font-medium uppercase tracking-[.12em] text-suave">Referencias</h2>
              <p className="mt-3 max-w-[28ch] text-[15px] text-tinta/75">Referencias laborales de Hikvision y la Universidad Javeriana disponibles a solicitud.</p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-linea pt-6 pr-16 text-[13px] text-suave md:pr-20">
            <span>© 2026 {contacto.nombre}</span>
            <span>Diseño y desarrollo: DilNic Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
