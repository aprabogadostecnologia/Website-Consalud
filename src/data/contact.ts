export const whatsappUrl = (mensaje: string) =>
  "https://wa.me/573057883941?text=" + encodeURIComponent(mensaje);

export const WHATSAPP_URL = whatsappUrl("Hola! Quiero solicitar asesoría sobre los servicios de SG-SST y Vigía.");
