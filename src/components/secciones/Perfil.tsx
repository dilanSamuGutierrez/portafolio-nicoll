"use client";
import { Chip, Indice } from "@/components/base/Piezas";
import { Lineas, Subir } from "@/components/base/Movimiento";
import { habilidadesBlandas, perfilTexto } from "@/datos/perfil";

export function Perfil() {
  return (
    <section id="perfil" aria-labelledby="titulo-perfil" className="margen pt-[clamp(90px,11vw,160px)]">
      <div className="flex items-center justify-between gap-4 border-b border-linea pb-5">
        <Indice n="01" texto="Perfil" />
        <span className="hidden font-mono text-xs uppercase tracking-[.1em] text-suave sm:block">Power Platform · Redes TCP/IP · Seguridad electrónica</span>
      </div>

      <Lineas id="titulo-perfil" className="mezcla mt-12 max-w-[24ch] text-[clamp(32px,4.4vw,64px)] font-semibold leading-[1.04] tracking-[-.045em] md:mt-16 [&_em]:text-azul-vivo">
        Especialista en Soporte TI L2 y <em>Automatización de Procesos</em> con más de 1,3 años de experiencia combinada.
      </Lineas>

      <Subir className="mt-12 grid gap-10 border-t border-linea pt-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <p className="max-w-[62ch] text-[17px] leading-relaxed text-tinta/80">
          Experiencia en resolución de incidentes técnicos, administración de redes TCP/IP y optimización de flujos de trabajo empresariales. {perfilTexto}
        </p>
        <div>
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-[.12em] text-suave">Habilidades</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {habilidadesBlandas.map((h) => <li key={h}><Chip tono="rosa" className="!text-[14px]">{h}</Chip></li>)}
          </ul>
        </div>
      </Subir>
    </section>
  );
}
