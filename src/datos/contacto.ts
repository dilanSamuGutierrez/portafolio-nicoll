// Datos tal como aparecen en el CV
export const contacto = {
  nombre: "Nicoll Valeria Herrera Pardo",
  nombreCorto: "Nicoll Herrera",
  cargo: "Analista de Soporte TI L2 | Automatización de Procesos",
  enfoque: "Power Platform · Redes TCP/IP · Seguridad electrónica",
  correo: "nvhp27.05@gmail.com",
  telefonoVisible: "+57 313 454 8950",
  whatsapp: {
    numero: "573134548950",
    mensaje: "Hola Nicoll, vi tu portafolio y me gustaría hablar contigo sobre una vacante en soporte TI / automatización.",
  },
  // Ruta del CV en /public. null = el botón de descarga no se muestra (pendiente)
  cv: "/cv-nicoll-herrera.pdf" as string | null,
};

export const enlaceWhatsApp = (mensaje = contacto.whatsapp.mensaje) =>
  `https://wa.me/${contacto.whatsapp.numero.replace(/\D/g, "")}?text=${encodeURIComponent(mensaje)}`;
