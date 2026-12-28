import emailjs from "@emailjs/browser";

export interface ContactData {
  name: string;
  company: string;
  phone: string;
  email: string;
  serviceOfInterest: string;
  consent: boolean;
}

export type ContactErrors = Partial<Record<keyof ContactData, string>>;

/** Orden visual de los campos, para llevar el foco al primero con error. */
export const CONTACT_FIELDS: (keyof ContactData)[] = ["name", "company", "phone", "email", "serviceOfInterest", "consent"];

/** Deja solo dígitos: descarta la extensión y el indicativo de Colombia de un número pegado. */
export function cleanPhone(value: string) {
  const digits = value.split(/ext/i)[0].replace(/\D/g, "");
  return digits.replace(/^(?:00)?57(?=\d{10}$)/, "").slice(0, 15);
}

export function validateContact(data: ContactData): ContactErrors {
  const errors: ContactErrors = {};
  if (data.name.trim().length < 2) errors.name = "Escribe tu nombre.";
  if (data.company.trim().length < 2) errors.company = "Escribe el nombre de tu empresa.";
  if (!/^\d{7,15}$/.test(data.phone)) errors.phone = "Escribe un teléfono de al menos 7 dígitos.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = "Escribe un correo válido, como nombre@empresa.com.";
  if (!data.consent) errors.consent = "Necesitamos tu autorización para poder contactarte.";
  return errors;
}

const TIMEOUT_MS = 20000;

/** Envía la solicitud y devuelve su código. Lanza un error si el servicio no confirma el envío. */
export async function sendContact(data: ContactData): Promise<string> {
  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env;
  if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
    throw new Error("Faltan las variables VITE_EMAILJS_*");
  }

  const ticketId = `CONSALUD-SST-${Math.floor(100000 + Math.random() * 900000)}`;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("El servicio de correo no respondió")), TIMEOUT_MS);
  });

  try {
    await Promise.race([
      emailjs.send(
        VITE_EMAILJS_SERVICE_ID,
        VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name.trim(),
          empresa: data.company.trim(),
          telefono: data.phone,
          reply_to: data.email.trim(),
          servicio: data.serviceOfInterest,
          date: new Date().toLocaleString("es-CO", { dateStyle: "long", timeStyle: "short", timeZone: "America/Bogota" }),
          ticket_id: ticketId,
          autorizacion_datos: "Sí",
        },
        VITE_EMAILJS_PUBLIC_KEY
      ),
      timeout,
    ]);
  } finally {
    clearTimeout(timer);
  }
  return ticketId;
}
