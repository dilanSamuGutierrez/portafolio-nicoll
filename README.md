# Portafolio · Nicoll Herrera

Portafolio profesional de **Nicoll Valeria Herrera Pardo** (Soporte TI L2 y Automatización de Procesos), creado por **DilNic Studio**.

- **Estructura:** basada en Relab.
- **Movimiento:** basado en Infloria.
- **Tecnología:** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, GSAP (ScrollTrigger y SplitText) y lucide-react.

## Ejecutar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Dónde cambiar cada cosa

| Qué | Archivo |
|---|---|
| WhatsApp, correo, mensaje inicial y ruta del CV | `src/datos/contacto.ts` |
| Perfil, experiencia, proyectos y herramientas | `src/datos/perfil.ts` |
| Rutas y textos alternativos de las fotos | `src/datos/imagenes.ts` |
| Fotos y logos (sobrescribir con el mismo nombre) | `public/imagenes/` y `public/logos/` · detalles en `IMAGENES.md` |
| Colores y tipografías | `src/app/globals.css` (bloque `@theme`) y `src/app/layout.tsx` |

**Botón "Descargar CV":** descarga `public/cv-nicoll-herrera.pdf`. Para actualizar el CV, reemplaza ese archivo con el mismo nombre.

## Estructura

```
src/
  app/            layout (fuentes locales, metadatos), page y globals.css
  components/
    base/         Movimiento (Lineas, Subir, Odometro, EncenderTexto, Marquee), Piezas (Nav, Boton, Chip, Indice), Flotantes
    secciones/    Hero, Perfil, Experiencia, Proyectos, Herramientas, Contacto (y Pie)
  datos/          contenido del CV, contacto e imágenes
  fuentes/        Geist, Geist Mono y Newsreader itálica (woff2)
```
