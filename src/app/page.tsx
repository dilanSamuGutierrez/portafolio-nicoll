import { Nav } from "@/components/base/Piezas";
import { Flotantes } from "@/components/base/Flotantes";
import { Hero } from "@/components/secciones/Hero";
import { Perfil } from "@/components/secciones/Perfil";
import { Experiencia } from "@/components/secciones/Experiencia";
import { Proyectos } from "@/components/secciones/Proyectos";
import { Herramientas } from "@/components/secciones/Herramientas";
import { Contacto, Pie } from "@/components/secciones/Contacto";

export default function Inicio() {
  return (
    <>
      <a href="#perfil" className="sr-only z-[60] rounded-full bg-azul px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Saltar al contenido
      </a>
      <Nav />
      <main>
        <Hero />
        <Perfil />
        <Experiencia />
        <Proyectos />
        <Herramientas />
        <Contacto />
      </main>
      <Pie />
      <Flotantes />
    </>
  );
}
