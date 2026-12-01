"use client";
import Image from "next/image";
import { Indice } from "@/components/base/Piezas";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { stack } from "@/datos/perfil";

export function Herramientas() {
  return (
    <section id="herramientas" aria-labelledby="titulo-herramientas" className="margen pt-[clamp(90px,11vw,160px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Indice n="04" texto="Herramientas" />
          <Lineas id="titulo-herramientas" className="mt-6 text-[clamp(36px,4.6vw,66px)] font-semibold leading-[.98] tracking-[-.05em]">
            Stack tecnológico
          </Lineas>
        </div>
        <p className="max-w-[46ch] text-[16px] leading-relaxed text-suave">
          Plataformas que maneja en soporte, automatización y seguridad electrónica. La etiqueta indica en qué empresa las usó.
        </p>
      </div>

      <Subir grupo className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stack.map((g) => (
          <div key={g.grupo} className="rounded-[26px] bg-papel p-5">
            <h3 className="font-mono text-[11px] font-medium uppercase leading-snug tracking-[.12em] text-suave">{g.grupo}</h3>
            <ul className="mt-5 grid gap-3">
              {g.items.map((h) => (
                <li key={h.nombre} className="flex items-center gap-3">
                  <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-linea bg-papel p-2">
                    <Image src={`/logos/${h.logo}.png`} alt="" width={64} height={64} className="size-full object-contain" />
                  </span>
                  <span className="grid gap-0.5 leading-tight">
                    <span className="text-[15px] font-medium">{h.nombre}</span>
                    {h.uso && <span className="font-mono text-[10px] uppercase tracking-[.1em] text-azul-vivo">{h.uso}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Subir>
    </section>
  );
}
