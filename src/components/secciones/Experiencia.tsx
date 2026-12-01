"use client";
import { useRef } from "react";
import { Building2, GraduationCap, ShieldCheck } from "lucide-react";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { Indice } from "@/components/base/Piezas";
import { Lineas } from "@/components/base/Movimiento";
import { experiencia } from "@/datos/perfil";

const iconos = [ShieldCheck, Building2, GraduationCap, GraduationCap];

export function Experiencia() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reducido()) return;
    // La línea se rellena con el scroll y cada punto se enciende al pasar (Infloria). El texto siempre se ve completo
    gsap.fromTo(".relleno", { scaleY: 0 }, {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: ".linea-tiempo", start: "top 65%", end: "bottom 65%", scrub: 0.5 },
    });
    gsap.utils.toArray<HTMLElement>(".etapa").forEach((e) => {
      gsap.fromTo(e.querySelector(".punto"), { backgroundColor: "#dfe1ea", scale: 0.7 }, {
        backgroundColor: "#3d5afe", scale: 1, duration: 0.4,
        scrollTrigger: { trigger: e, start: "top 65%", toggleActions: "play none none reverse" },
      });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="experiencia" aria-labelledby="titulo-experiencia" className="px-[max(20px,4vw)] pt-[clamp(90px,11vw,170px)]">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Indice n="02" texto="Experiencia" />
            <Lineas id="titulo-experiencia" className="mezcla mt-6 text-[clamp(40px,5.6vw,80px)] font-semibold leading-[.95] tracking-[-.05em] [&_em]:text-azul-vivo">
              Experiencia <em>y formación</em>.
            </Lineas>
          </div>
          <p className="max-w-[36ch] text-[16px] leading-relaxed text-suave">
            De la mesa de ayuda universitaria al soporte de nivel 2 para integradores de seguridad electrónica en Latinoamérica.
          </p>
        </div>

        <ol className="linea-tiempo relative mt-14">
          <span aria-hidden className="absolute bottom-10 left-[19px] top-10 w-px bg-linea md:left-[223px]">
            <span className="relleno absolute inset-0 origin-top bg-azul-vivo" />
          </span>
          {experiencia.map((e, i) => {
            const Icono = iconos[i];
            const actual = e.tipo === "Actual";
            return (
              <li key={e.cargo} className="etapa relative grid grid-cols-[40px_1fr] gap-x-5 border-b border-linea py-9 md:grid-cols-[180px_40px_64px_1fr_auto] md:gap-x-6">
                <div className="sube col-start-2 mb-4 md:col-start-1 md:mb-0">
                  <b className={`block text-[clamp(40px,4vw,60px)] font-semibold leading-none tracking-[-.05em] ${i < 2 ? "text-azul" : "text-tinta/70"}`}>{e.desde.split(" ").pop()}</b>
                  <span className="mt-2 block font-mono text-xs uppercase tracking-[.1em] text-suave">{e.desde} → {e.hasta}</span>
                </div>
                <span aria-hidden className="col-start-1 row-start-1 flex justify-center pt-4 md:col-start-2 md:row-start-auto md:pt-5">
                  <span className="punto relative z-10 size-3.5 rounded-full bg-azul-vivo ring-[6px] ring-fondo" />
                </span>
                <span aria-hidden className={`sube col-start-2 hidden size-16 place-items-center rounded-2xl md:col-start-3 md:grid ${actual ? "bg-azul text-white" : "bg-papel text-azul"}`}>
                  <Icono size={24} />
                </span>
                <div className="sube col-start-2 md:col-start-4">
                  <h3 className="text-[clamp(22px,2.2vw,30px)] font-semibold leading-tight tracking-[-.035em]">{e.cargo}</h3>
                  <p className="mt-1 text-[15px] text-suave">{e.lugar}</p>
                  {e.puntos.length > 0 && (
                    <ul className="mt-4 grid max-w-[70ch] gap-2 text-[15px] leading-relaxed text-tinta/75">
                      {e.puntos.map((p) => (
                        <li key={p} className="flex gap-3"><span aria-hidden className="mt-[.6em] size-1.5 shrink-0 rounded-full bg-rosa ring-2 ring-rosa-suave" />{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <span className={`sube col-start-2 mt-4 w-max self-start rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[.1em] md:col-start-5 md:mt-1 ${actual ? "bg-azul text-white" : "border border-linea bg-papel text-suave"}`}>
                  {e.tipo}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
