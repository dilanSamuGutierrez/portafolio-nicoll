import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

// Fuentes locales (Geist, Geist Mono y Newsreader itálica) para no depender de Google Fonts
const sans = localFont({ src: "../fuentes/geist.woff2", variable: "--fuente-sans", weight: "100 900", display: "swap" });
const mono = localFont({ src: "../fuentes/geist-mono.woff2", variable: "--fuente-mono", weight: "100 900", display: "swap" });
const serif = localFont({ src: "../fuentes/newsreader-italic.woff2", variable: "--fuente-serif", weight: "400", style: "italic", display: "swap" });

export const metadata: Metadata = {
  title: "Nicoll Herrera · Analista de Soporte TI L2 | Automatización de Procesos",
  description:
    "Portafolio de Nicoll Valeria Herrera Pardo: soporte técnico nivel 2, redes TCP/IP, seguridad electrónica y automatización con Power Apps, Power Automate y Power BI. Abierta a nuevas oportunidades laborales.",
  openGraph: {
    title: "Nicoll Herrera · Soporte TI L2 y Automatización",
    description: "Analista de soporte TI L2 abierta a nuevas oportunidades: soporte, redes y automatización con Power Platform.",
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f2f3f7" };

const scriptMovimiento = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* Marca <html class="js"> antes de hidratar para ocultar las entradas sin parpadeo */}
        <Script id="movimiento" strategy="beforeInteractive">{scriptMovimiento}</Script>
        {children}
      </body>
    </html>
  );
}
