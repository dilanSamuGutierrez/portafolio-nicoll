"use client";
import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { contacto, enlaceWhatsApp } from "@/datos/contacto";

const base =
  "pointer-events-auto grid place-items-center rounded-full transition-[opacity,visibility,transform] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azul-vivo";

// Elegidos en el briefing: WhatsApp + volver arriba. Una sola pila abajo a la derecha
export function Flotantes() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const revisar = () => setVisible(scrollY > innerHeight * 1.2);
    revisar(); addEventListener("scroll", revisar, { passive: true });
    return () => removeEventListener("scroll", revisar);
  }, []);

  const subir = () => {
    const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: 0, behavior: reducido ? "auto" : "smooth" });
    document.getElementById("inicio")?.focus({ preventScroll: true });
  };

  const numero = contacto.whatsapp.numero.replace(/\D/g, "");
  return (
    <div className="pointer-events-none fixed bottom-[max(16px,env(safe-area-inset-bottom))] right-4 z-40 flex flex-col items-end gap-3 md:right-6 [[data-menu=abierto]_&]:hidden">
      <button type="button" onClick={subir} aria-label="Volver arriba"
        className={`${base} size-12 border border-linea bg-papel text-azul shadow-[0_14px_30px_-16px_rgb(18_23_54/.45)] hover:-translate-y-0.5 ${visible ? "opacity-100" : "invisible translate-y-2 opacity-0"}`}>
        <ArrowUp size={18} />
      </button>
      {numero.length >= 10 && (
        <a href={enlaceWhatsApp()} target="_blank" rel="noopener noreferrer"
          aria-label="Escribir a Nicoll por WhatsApp (abre en otra pestaña)"
          className={`${base} group relative size-14 bg-azul text-white shadow-[0_18px_36px_-14px_rgb(27_42_107/.7)] hover:scale-105`}>
          <MessageCircle size={23} />
          <span aria-hidden className="absolute right-0.5 top-0.5 size-3 rounded-full border-2 border-azul bg-rosa" />
        </a>
      )}
    </div>
  );
}
