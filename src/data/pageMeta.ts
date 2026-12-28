export const SITE_URL = "https://somosconsalud.com";

/**
 * Título y descripción de cada ruta. Los usa la app y también el build (vite.config.ts), que genera
 * un HTML por ruta para que GitHub Pages responda 200. Una página nueva debe agregarse aquí.
 */
export const PAGE_META = {
  "/": {
    title: "Consalud | Seguridad y Salud en el Trabajo en Colombia",
    description: "Asesoría en Seguridad y Salud en el Trabajo para empresas en Colombia: SG-SST, riesgo psicosocial, capacitaciones, auditorías y asesoría legal. Desde 1998 en Bogotá.",
  },
  "/vigia": {
    title: "Vigía SST: detección de riesgos laborales con IA | Consalud",
    description: "Vigía analiza tus cámaras con inteligencia artificial, detecta EPP, uso de celular y situaciones de riesgo, y avisa al supervisor SST en tiempo real.",
  },
  "/bateria": {
    title: "Batería de Riesgo Psicosocial digital | Consalud",
    description: "Aplica la Batería de Riesgo Psicosocial desde el celular con un código QR y recibe un informe firmado por un psicólogo especialista. Resolución 2764 de 2022.",
  },
  "/privacidad": {
    title: "Política de privacidad y tratamiento de datos personales | Consalud",
    description: "Cómo Consalud recoge, usa y protege tus datos personales, y cómo ejercer tus derechos según la Ley 1581 de 2012.",
  },
  "/terminos": {
    title: "Términos y condiciones de uso | Consalud",
    description: "Condiciones de uso del sitio web de Consalud.",
  },
} as const;
