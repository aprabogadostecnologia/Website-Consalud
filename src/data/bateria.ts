// Datos de la Batería de Riesgo Psicosocial que comparten el slide del hero y la página /bateria.
// Escala de riesgo FIJA: los mismos colores que usa la aplicación (getRiskColor / --r1..--r5).

export const BATERIA_ACCENT = "#F29A4C";
export const BATERIA_NAVY = "#103960";

export const RISK_LEVELS = [
  { label: "Sin riesgo", color: "#2E7D32", text: "#ffffff" },
  { label: "Bajo", color: "#FBC02D", text: "#1f2937" },
  { label: "Medio", color: "#EF6C00", text: "#ffffff" },
  { label: "Alto", color: "#C62828", text: "#ffffff" },
  { label: "Muy alto", color: "#7B1FA2", text: "#ffffff" },
] as const;

// Ranking ilustrativo (ficticio): % de personas en riesgo alto o muy alto por dimensión.
// Misma vista que "Dónde intervenir primero" en el panel de la empresa.
export const DEMO_RANKING = [
  { name: "Demandas emocionales", pct: 46 },
  { name: "Claridad de rol", pct: 31 },
  { name: "Características del liderazgo", pct: 24 },
  { name: "Reconocimiento y compensación", pct: 17 },
];

export const whatsappBateria = (mensaje: string) =>
  "https://wa.me/573057883941?text=" + encodeURIComponent(mensaje);

export const WHATSAPP_BATERIA_URL = whatsappBateria(
  "Hola, quiero cotizar la *Batería de Riesgo Psicosocial Digital* de Consalud para mi empresa.");
