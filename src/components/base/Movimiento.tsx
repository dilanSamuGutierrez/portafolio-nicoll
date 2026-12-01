"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, reducido } from "@/lib/gsap";

type Etiqueta = "h1" | "h2" | "h3" | "p" | "div" | "span";

// Titular que entra por líneas desde una máscara (Infloria)
export function Lineas({ as = "h2", alCargar = false, retraso = 0, className, children, id }:
  { as?: Etiqueta; alCargar?: boolean; retraso?: number; className?: string; children: React.ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    if (reducido()) { gsap.set(el, { opacity: 1 }); return; }
    SplitText.create(el, {
      type: "lines", mask: "lines", autoSplit: true,
      onSplit: (s) => {
        gsap.set(el, { opacity: 1 });
        return gsap.from(s.lines, {
          yPercent: 115, duration: 1.15, ease: "power4.out", stagger: 0.1, delay: retraso,
          scrollTrigger: alCargar ? undefined : { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  }, { scope: ref });
  return <Tag ref={ref} id={id} data-revelar className={className}>{children}</Tag>;
}

// Aparece subiendo; con grupo anima los hijos en cascada
export function Subir({ grupo = false, retraso = 0, className, children, as = "div" }:
  { grupo?: boolean; retraso?: number; className?: string; children: React.ReactNode; as?: Etiqueta | "ul" | "ol" }) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;
  useGSAP(() => {
    const el = ref.current;
    if (!el) return;
    const blancos = grupo ? Array.from(el.children) : [el];
    if (reducido()) { gsap.set([el, ...blancos], { opacity: 1 }); return; }
    if (grupo) gsap.set(el, { opacity: 1 });
    gsap.fromTo(blancos, { y: 44, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1.05, ease: "power3.out", stagger: grupo ? 0.09 : 0, delay: retraso,
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  }, { scope: ref });
  return <Tag ref={ref} data-revelar className={className}>{children}</Tag>;
}

// Cifra tipo odómetro: cada dígito rueda hasta su valor (Infloria)
export function Odometro({ valor, className }: { valor: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const tiras = gsap.utils.toArray<HTMLElement>(".tira", ref.current);
    tiras.forEach((t) => {
      const d = Number(t.dataset.digito);
      if (reducido()) { gsap.set(t, { yPercent: -d * 10 }); return; }
      gsap.fromTo(t, { yPercent: 0 }, {
        yPercent: -d * 10, duration: 1.8 + d * 0.08, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 92%", once: true },
      });
    });
  }, { scope: ref });
  return (
    <span ref={ref} className={`inline-flex tabular-nums ${className ?? ""}`} aria-label={valor} role="text">
      {valor.split("").map((c, i) =>
        /\d/.test(c) ? (
          <span key={i} aria-hidden className="relative inline-block h-[1.12em] overflow-x-visible overflow-y-clip leading-[1.12em]">
            <span className="tira block" data-digito={c}>
              {Array.from({ length: 10 }, (_, n) => <span key={n} className="block h-[1.12em] leading-[1.12em]">{n}</span>)}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden className="inline-block leading-[1.12em]">{c}</span>
        ),
      )}
    </span>
  );
}

// Párrafo que se enciende palabra por palabra con el scroll (Infloria)
export function EncenderTexto({ as = "p", className, children }: { as?: Etiqueta; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;
  useGSAP(() => {
    const el = ref.current;
    if (!el || reducido()) return;
    SplitText.create(el, {
      type: "words", autoSplit: true,
      onSplit: (s) => gsap.fromTo(s.words, { opacity: 0.16 }, {
        opacity: 1, ease: "none", stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 },
      }),
    });
  }, { scope: ref });
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

// Franja infinita; repite el contenido para cubrir el ancho
export function Marquee({ segundos = 40, reversa = false, className, children }:
  { segundos?: number; reversa?: boolean; className?: string; children: React.ReactNode }) {
  const pista = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (reducido()) return;
    gsap.fromTo(pista.current, { xPercent: reversa ? -50 : 0 }, { xPercent: reversa ? 0 : -50, duration: segundos, ease: "none", repeat: -1 });
  });
  const copia = (oculta: boolean) => (
    <div aria-hidden={oculta || undefined} className="flex shrink-0 items-center gap-3 pr-3">{children}</div>
  );
  return (
    <div className={`flex overflow-hidden ${className ?? ""}`}>
      <div ref={pista} className="flex w-max shrink-0">
        {copia(false)}{copia(true)}{copia(true)}{copia(true)}
      </div>
    </div>
  );
}
