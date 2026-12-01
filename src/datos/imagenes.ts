// Todas las fotos del sitio. Para reemplazar una, sobrescribe el archivo en public/imagenes con el mismo nombre.
// Prompts de cada imagen en IMAGENES.md
export const imagenes = {
  retratoHero: { src: "/imagenes/retrato-hero.png", alt: "Retrato de Nicoll Herrera sonriendo" },
  proyectoZoom: { src: "/imagenes/proyecto-zoom.jpg", alt: "Portátil con una app de programación de sesiones en formato calendario" },
  proyectoPermisos: { src: "/imagenes/proyecto-permisos.jpg", alt: "Tableta con una app de solicitudes de permisos y estados de aprobación" },
  proyectoTableros: { src: "/imagenes/proyecto-tableros.jpg", alt: "Dos monitores con tableros de indicadores de una mesa de servicio" },
  proyectoNotificaciones: { src: "/imagenes/proyecto-notificaciones.jpg", alt: "Celular sobre un escritorio mostrando notificaciones automáticas de correo" },
} as const;

export type ClaveImagen = keyof typeof imagenes;
