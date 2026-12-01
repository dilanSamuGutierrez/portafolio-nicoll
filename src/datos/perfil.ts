// Contenido tomado del CV de Nicoll Valeria Herrera Pardo
import type { ClaveImagen } from "./imagenes";

export const habilidadesBlandas = [
  "Adaptabilidad y aprendizaje rápido",
  "Proactividad",
  "Resolución de problemas",
  "Comunicación efectiva",
  "Autogestión",
  "Responsabilidad",
];

export const idiomas = "Español (nativo) · Inglés A1";

export const perfilTexto =
  "Amplio dominio en la implementación de soluciones Low-Code con el ecosistema Microsoft Power Platform (Power Apps, Power Automate, Power BI), integración de servicios mediante APIs REST y diagnóstico de conectividad e infraestructura para plataformas tecnológicas y de seguridad electrónica. Experiencia demostrada en gestión de incidentes bajo metodologías ITSM (Aranda, Freshdesk), cumplimiento de SLAs y generación de analítica de datos para la toma de decisiones.";

export type Proyecto = {
  titulo: string;
  necesidad: string;
  hice: string;
  herramientas: string[];
  imagen: ClaveImagen;
};

// Proyectos tomados de la experiencia en la Universidad Javeriana (DTI), según el CV
export const proyectos: Proyecto[] = [
  {
    titulo: "Programador de sesiones de Zoom",
    necesidad: "Administrar y programar las sesiones de Zoom de la universidad.",
    hice: "Desarrollé una aplicación para la administración y programación de sesiones, integrando la API de Zoom con Power Apps y Power Automate.",
    herramientas: ["Power Apps", "Power Automate", "API de Zoom"],
    imagen: "proyectoZoom",
  },
  {
    titulo: "Gestión de permisos internos",
    necesidad: "Optimizar la gestión de permisos internos.",
    hice: "Diseñé e implementé aplicaciones en Microsoft Power Apps para gestionarlos.",
    herramientas: ["Power Apps"],
    imagen: "proyectoPermisos",
  },
  {
    titulo: "Tableros e informes de la mesa de servicio",
    necesidad: "Seguir los indicadores de gestión y analizar las llamadas e incidentes atendidos por los agentes de soporte.",
    hice: "Desarrollé informes y tableros en Power BI e implementé reportes para el registro y análisis de llamadas e incidentes.",
    herramientas: ["Power BI"],
    imagen: "proyectoTableros",
  },
  {
    titulo: "Automatización de notificaciones",
    necesidad: "Agilizar procesos y notificaciones institucionales.",
    hice: "Automaticé procesos y notificaciones institucionales mediante Microsoft Power Automate.",
    herramientas: ["Power Automate"],
    imagen: "proyectoNotificaciones",
  },
];

export type Etapa = {
  desde: string;
  hasta: string;
  cargo: string;
  lugar: string;
  tipo: string;
  puntos: string[];
};

export const experiencia: Etapa[] = [
  {
    desde: "Mar 2026",
    hasta: "Actualidad",
    cargo: "Agente de soporte técnico",
    lugar: "Hikvision LATAM (vía Américas B.P.S)",
    tipo: "Actual",
    puntos: [
      "Brindo soporte técnico especializado de nivel 2 a clientes e integradores de Latinoamérica en plataformas de videovigilancia, control de acceso y seguridad electrónica.",
      "Diagnostico y soluciono incidencias de conectividad y redes, incluyendo direccionamiento IP, protocolos TCP/IP, segmentación de redes y configuración de port forwarding.",
      "Realizo asistencia técnica remota mediante TeamViewer y gestiono incidentes y requerimientos a través de Freshdesk.",
      "Atiendo problemas de configuración, conectividad, actualización de firmware e integración de dispositivos con plataformas como Hik-Connect y HikCentral Professional.",
      "Gestiono casos técnicos orientados a la resolución de incidencias y al cumplimiento de los acuerdos de nivel de servicio (SLA).",
    ],
  },
  {
    desde: "Mar 2025",
    hasta: "Sept 2025",
    cargo: "Soporte TI · Dirección de Tecnologías de la Información (DTI)",
    lugar: "Universidad Javeriana",
    tipo: "6 meses",
    puntos: [
      "Brindé soporte técnico de primer y segundo nivel a docentes, estudiantes y personal administrativo.",
      "Gestioné incidentes relacionados con aplicaciones institucionales, cuentas de correo electrónico, restablecimiento de contraseñas y servicios tecnológicos.",
      "Administré y realicé seguimiento a incidentes y requerimientos mediante la plataforma Aranda Service Desk.",
      "Diseñé e implementé aplicaciones en Microsoft Power Apps para optimizar la gestión de permisos internos.",
      "Desarrollé una aplicación para la administración y programación de sesiones de Zoom, integrando la API de Zoom con Power Apps y Power Automate.",
      "Automaticé procesos y notificaciones institucionales mediante Microsoft Power Automate.",
      "Desarrollé informes y tableros en Power BI para el seguimiento de indicadores de gestión.",
      "Implementé reportes para el registro y análisis de llamadas e incidentes atendidos por los agentes de soporte.",
      "Contribuí a la optimización de procesos internos mediante soluciones de automatización y herramientas de análisis de datos.",
    ],
  },
  {
    desde: "2024",
    hasta: "2025",
    cargo: "Tecnóloga en Análisis y Desarrollo de Software",
    lugar: "Servicio Nacional de Aprendizaje · SENA",
    tipo: "Formación",
    puntos: [],
  },
  {
    desde: "2022",
    hasta: "2023",
    cargo: "Técnica en Programación de Software",
    lugar: "Servicio Nacional de Aprendizaje · SENA",
    tipo: "Formación",
    puntos: [],
  },
];

// Logos en public/logos/<archivo>.png (160×160, fondo transparente). Para cambiar uno, sobrescribe el PNG con el mismo nombre
export type Herramienta = { nombre: string; logo: string; uso?: string };
export const stack: { grupo: string; items: Herramienta[] }[] = [
  { grupo: "Automatización y datos", items: [
    { nombre: "Power Apps", logo: "power-apps", uso: "Javeriana" },
    { nombre: "Power Automate", logo: "power-automate", uso: "Javeriana" },
    { nombre: "Power BI", logo: "power-bi", uso: "Javeriana" },
  ] },
  { grupo: "Integraciones y colaboración", items: [
    { nombre: "API de Zoom", logo: "zoom", uso: "Javeriana" },
    { nombre: "SharePoint", logo: "sharepoint" },
    { nombre: "Microsoft 365", logo: "microsoft-365" },
  ] },
  { grupo: "Soporte técnico", items: [
    { nombre: "Freshdesk", logo: "freshdesk", uso: "Hikvision" },
    { nombre: "TeamViewer", logo: "teamviewer", uso: "Hikvision" },
    { nombre: "Aranda Service Desk", logo: "aranda", uso: "Javeriana" },
  ] },
  { grupo: "Seguridad y control de acceso", items: [
    { nombre: "iVMS-4200", logo: "ivms-4200" },
    { nombre: "Hik-Connect", logo: "hik-connect", uso: "Hikvision" },
    { nombre: "SADP Tool", logo: "sadp-tool" },
    { nombre: "HikCentral Professional", logo: "hikcentral", uso: "Hikvision" },
  ] },
  { grupo: "Redes", items: [
    { nombre: "TCP/IP", logo: "tcp-ip", uso: "Hikvision" },
    { nombre: "Direccionamiento IP", logo: "direccionamiento-ip", uso: "Hikvision" },
  ] },
];
