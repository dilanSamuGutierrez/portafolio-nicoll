"use client";
import Image from "next/image";
import { Boton, Indice } from "@/components/base/Piezas";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { proyectos } from "@/datos/perfil";
import { imagenes } from "@/datos/imagenes";
import { enlaceWhatsApp } from "@/datos/contacto";

// Cuadrícula 2×2: cada proyecto se lee completo sin desplazamientos raros
export function Proyectos() {
  return (
    <section id="proyectos" aria-labelledby="titulo-proyectos" className="mt-[clamp(90px,11vw,160px)] px-2 md:px-3">
      <div className="margen rounded-[36px] bg-tinta py-16 text-white md:rounded-[44px] md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Indice n="03" texto="Proyectos" oscuro />
            <Lineas id="titulo-proyectos" className="mezcla mt-6 max-w-[16ch] text-[clamp(36px,4.4vw,64px)] font-semibold leading-[.98] tracking-[-.045em] [&_em]:text-rosa">
              Soluciones en <em>Power Platform</em>.
            </Lineas>
          </div>
          <div className="grid max-w-[40ch] gap-5">
            <p className="text-[16px] leading-relaxed text-white/70">
              Desarrolladas en la Dirección de Tecnologías de la Información de la Universidad Javeriana para optimizar procesos internos con automatización y análisis de datos.
            </p>
            <Boton href={enlaceWhatsApp("Hola Nicoll, vi tus proyectos en Power Platform y me gustaría conversar contigo sobre una vacante.")} externo texto="Preguntar por un proyecto" variante="rosa" className="w-max" />
          </div>
        </div>

        <Subir grupo as="ul" className="mt-12 grid gap-4 md:grid-cols-2">
          {proyectos.map((p, i) => {
            const img = imagenes[p.imagen];
            return (
              <li key={p.titulo}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white/[.04]">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span className="absolute left-4 top-4 rounded-full bg-tinta/75 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[.12em] backdrop-blur">0{i + 1} · Javeriana · 2025</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-5 p-6 md:p-8">
                    <h3 className="text-[clamp(23px,2vw,30px)] font-semibold leading-tight tracking-[-.035em]">{p.titulo}</h3>
                    <dl className="grid gap-4 text-[15px] leading-relaxed">
                      <div className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-4">
                        <dt className="font-mono text-[11px] uppercase tracking-[.12em] text-rosa sm:pt-1">Necesidad</dt>
                        <dd className="text-white/75">{p.necesidad}</dd>
                      </div>
                      <div className="grid gap-1 sm:grid-cols-[110px_1fr] sm:gap-4">
                        <dt className="font-mono text-[11px] uppercase tracking-[.12em] text-rosa sm:pt-1">Qué hice</dt>
                        <dd className="text-white/90">{p.hice}</dd>
                      </div>
                    </dl>
                    <ul className="mt-auto flex flex-wrap gap-2 pt-1" aria-label="Herramientas">
                      {p.herramientas.map((h) => <li key={h} className="rounded-full border border-white/20 px-3 py-1 text-[13px] text-white/85">{h}</li>)}
                    </ul>
                  </div>
                </article>
              </li>
            );
          })}
        </Subir>
      </div>
    </section>
  );
}
