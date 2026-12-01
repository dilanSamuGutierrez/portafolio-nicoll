"use client";
import Image from "next/image";
import { useRef } from "react";
import { Download, Headset } from "lucide-react";
import { gsap, useGSAP, reducido } from "@/lib/gsap";
import { Boton, Chip } from "@/components/base/Piezas";
import { Odometro, Subir } from "@/components/base/Movimiento";
import { contacto, enlaceWhatsApp } from "@/datos/contacto";
import { imagenes } from "@/datos/imagenes";

const datos = [
  { etiqueta: "Actualmente", valor: "Soporte técnico nivel 2 · Hikvision LATAM" },
  { etiqueta: "Enfoque", valor: "Power Platform · Redes TCP/IP · Seguridad electrónica" },
  { etiqueta: "Formación", valor: "Tecnóloga en Análisis y Desarrollo de Software · SENA" },
  { etiqueta: "Idiomas", valor: "Español (nativo) · Inglés A1" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (reducido()) return;
    gsap.set(".hero-r", { opacity: 1 });
    const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.15 });
    tl.from(".fila", { yPercent: 110, duration: 1.2, stagger: 0.12 })
      .from(".pildora", { scale: 0.6, rotate: -6, opacity: 0, duration: 1, ease: "back.out(1.6)" }, 0.45)
      .from(".nota", { opacity: 0, y: 12, duration: 0.8 }, 0.7)
      .from(".entra", { opacity: 0, y: 24, duration: 0.9, stagger: 0.08 }, 0.8);

    // Arco que se dibuja alrededor del retrato
    gsap.fromTo(".arco", { strokeDashoffset: 1 }, {
      strokeDashoffset: 0.42, duration: 1.8, ease: "power3.inOut",
      scrollTrigger: { trigger: ".retrato", start: "top 85%", once: true },
    });
    // El retrato baja más lento que el scroll (profundidad)
    gsap.to(".retrato-caja", {
      y: -60, ease: "none",
      scrollTrigger: { trigger: ".retrato", start: "top bottom", end: "bottom top", scrub: true },
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="inicio" tabIndex={-1} className="relative isolate px-3 pt-32 outline-none md:pt-40">
      {/* Fondo: cuadrícula y bloques redondeados (Relab) */}
      <div aria-hidden className="cuadricula pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]" />
      <div aria-hidden className="pointer-events-none absolute right-[3%] top-36 -z-10 hidden gap-3 lg:grid">
        <span className="h-16 w-40 rounded-[22px] bg-papel/70" />
        <span className="ml-20 size-20 rounded-[24px] bg-rosa-suave" />
        <span className="ml-6 size-14 rounded-full bg-papel/70" />
      </div>
      <div aria-hidden className="pointer-events-none absolute left-[3%] top-[420px] -z-10 hidden gap-3 lg:grid">
        <span className="size-20 rounded-[24px] bg-papel/70" />
        <span className="ml-14 h-16 w-36 rounded-[22px] bg-azul/[.05]" />
      </div>

      <div className="mx-auto max-w-[1100px] text-center">
        <h1 data-revelar className="hero-r mx-auto grid justify-items-center text-[clamp(46px,8.4vw,112px)] font-semibold leading-[.92] tracking-[-.055em]">
          <span className="block overflow-hidden pb-[.06em]">
            <span className="fila inline-flex items-center gap-[.18em]">
              <span aria-hidden className="grid size-[.78em] -rotate-12 place-items-center rounded-[.24em] bg-rosa text-azul">
                <Headset className="size-[.46em]" strokeWidth={2.2} />
              </span>
              Soporte TI
            </span>
          </span>
          <span className="relative block overflow-hidden pb-[.06em]">
            <span className="fila inline-block">que resuelve</span>
          </span>
          <span className="relative mt-[.1em] block">
            <span className="pildora pildora-degradado inline-block rounded-[.22em] px-[.28em] pb-[.12em] pt-[.04em] text-white">
              y <em className="font-serif font-normal italic tracking-[-.02em]">automatiza</em>
            </span>
            <span className="nota absolute left-full top-1/2 ml-4 hidden w-max -translate-y-1/2 text-left font-mono text-[12px] font-medium uppercase leading-snug tracking-[.08em] text-suave md:block">
              ® Power Platform<br />Redes TCP/IP<br />Seguridad electrónica
            </span>
          </span>
        </h1>

        <p data-revelar className="hero-r entra mx-auto mt-8 max-w-[56ch] text-[clamp(16px,1.35vw,19px)] leading-relaxed text-tinta/75">
          Soy <strong className="font-semibold text-tinta">{contacto.nombreCorto}</strong>, analista de soporte TI nivel 2 y busco mi próximo rol en soporte o automatización de procesos. Diagnostico incidencias de conectividad y redes en plataformas de seguridad electrónica, y automatizo procesos con Power Apps, Power Automate y Power BI.
        </p>
        <div data-revelar className="hero-r entra mt-8 flex flex-wrap justify-center gap-3">
          <Boton href={enlaceWhatsApp()} externo texto="Contactar por WhatsApp" />
          {contacto.cv && <Boton href={contacto.cv} descargar texto="Descargar CV" variante="blanco" icono={<Download size={17} />} />}
        </div>
      </div>

      {/* Panel con retrato circular (Relab hero-intro) */}
      <div className="retrato relative mx-auto mt-14 max-w-[1280px] md:mt-20">
        <div className="retrato-caja relative z-10 mx-auto w-[min(330px,74vw)]">
          <svg viewBox="0 0 100 100" aria-hidden className="absolute -inset-[7%] size-[114%] -rotate-[130deg]">
            <defs>
              <linearGradient id="arco" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3d5afe" /><stop offset="1" stopColor="#f0b8c9" />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="47" fill="none" stroke="#dfe1ea" strokeWidth=".5" />
            <circle className="arco" cx="50" cy="50" r="47" fill="none" stroke="url(#arco)" strokeWidth="2.2" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset="0.42" />
          </svg>
          <div className="relative aspect-square overflow-hidden rounded-full bg-gradient-to-b from-[#c9d3f5] to-rosa">
            <Image src={imagenes.retratoHero.src} alt={imagenes.retratoHero.alt} fill sizes="330px" loading="eager" fetchPriority="high" className="object-cover object-top" />
          </div>
        </div>
        <div className="relative z-10 mx-auto mt-8 grid max-w-[330px] justify-items-center gap-2 text-center">
          <Chip className="!py-1 !text-[12px]"><i className="size-1.5 rounded-full bg-emerald-500" /> Abierta a nuevas oportunidades</Chip>
          <h2 className="mt-1 text-[clamp(22px,2.2vw,28px)] font-semibold leading-tight tracking-[-.035em]">{contacto.nombre}</h2>
          <p className="text-[15px] leading-snug text-suave">{contacto.cargo.split(" | ").map((c) => <span key={c} className="block">{c}</span>)}</p>
        </div>

        <div className="relative -mt-[290px] rounded-[36px] bg-gradient-to-b from-papel to-papel/60 px-5 pb-8 pt-[310px] md:-mt-[300px] md:rounded-[44px] md:px-10 md:pb-12 md:pt-14">
          <div className="grid gap-10 md:min-h-[290px] md:grid-cols-[1fr_330px_1fr] md:items-center md:gap-6">
            <Subir className="grid justify-items-center gap-3 text-center md:justify-items-start md:text-left">
              <b className="text-[clamp(64px,7vw,104px)] font-semibold leading-none tracking-[-.06em]">
                <Odometro valor="1,3" /><span className="ml-[.06em] text-azul-vivo">+</span>
              </b>
              <p className="max-w-[24ch] text-[15px] leading-snug text-tinta/75">años de experiencia combinada en soporte TI y automatización de procesos.</p>
            </Subir>
            <div aria-hidden className="hidden md:block" />
            <Subir as="ul" className="grid gap-3 text-[15px] md:justify-self-end">
              {datos.map((d) => (
                <li key={d.etiqueta} className="grid grid-cols-[110px_1fr] items-baseline gap-3 border-b border-linea pb-3 last:border-0">
                  <span className="font-mono text-[11px] uppercase tracking-[.1em] text-suave">{d.etiqueta}</span>
                  <span className="font-medium">{d.valor}</span>
                </li>
              ))}
            </Subir>
          </div>
        </div>
      </div>
    </section>
  );
}
