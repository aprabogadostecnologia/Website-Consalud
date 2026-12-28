import React from "react";

// Datos del responsable del tratamiento. Un campo en null se muestra como "por confirmar"
// y la página enseña un aviso de BORRADOR hasta que todos estén completos.
export const LEGAL_ENTITY: Record<"razonSocial" | "nit" | "domicilio" | "correo" | "telefono" | "vigencia", string | null> = {
  razonSocial: "CONSALUD C & G Y GESTION EN SALUD S.A.S.",
  nit: "830.045.959-2",
  domicilio: "Avenida Carrera 15 # 88-66, Bogotá D.C., Colombia",
  correo: "consalud@consultoresempresariales.com.co", // consultas y reclamos de datos personales
  telefono: "+57 305 788 3941",
  vigencia: "3 de diciembre de 2026",
};

export const LEGAL_IS_DRAFT = Object.values(LEGAL_ENTITY).some((v) => v === null);

const FIELD_LABEL: Record<keyof typeof LEGAL_ENTITY, string> = {
  razonSocial: "razón social",
  nit: "NIT",
  domicilio: "domicilio",
  correo: "correo de contacto",
  telefono: "teléfono",
  vigencia: "fecha de vigencia",
};

/** Valor del responsable o, si falta, una marca visible "por confirmar". */
export function E({ k }: { k: keyof typeof LEGAL_ENTITY }) {
  const v = LEGAL_ENTITY[k];
  if (v) return <>{v}</>;
  return <mark className="bg-amber-100 text-amber-800 rounded px-1 font-bold">[por confirmar: {FIELD_LABEL[k]}]</mark>;
}

export type LegalSection = { id: string; title: string; body: React.ReactNode };

const P = ({ children }: { children: React.ReactNode }) => <p>{children}</p>;
const UL = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="list-disc pl-5 space-y-1.5">{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
);

/* ─────────────────────────── POLÍTICA DE PRIVACIDAD ─────────────────────────── */

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "responsable",
    title: "Responsable del tratamiento",
    body: (
      <>
        <P>
          <b><E k="razonSocial" /></b> (en adelante, «Consalud»), identificada con NIT <E k="nit" />, con domicilio en <E k="domicilio" />,
          correo electrónico <E k="correo" /> y teléfono <E k="telefono" />, es responsable del tratamiento de los datos personales
          que recoge a través de este sitio web y en la prestación de sus servicios.
        </P>
        <P>
          Esta política se expide en cumplimiento de la Ley 1581 de 2012, el Decreto 1074 de 2015 (Capítulo 25, Título 2, Parte 2,
          Libro 2) y las demás normas que los modifiquen o complementen.
        </P>
      </>
    ),
  },
  {
    id: "datos",
    title: "Qué datos recogemos",
    body: (
      <>
        <P><b>En este sitio web.</b> Cuando usted llena el formulario de contacto recogemos su nombre, el nombre de su empresa, su teléfono, su correo electrónico y el servicio de su interés. Si nos escribe por WhatsApp, correo o teléfono, tratamos los datos que usted nos comparta en esa conversación.</P>
        <P><b>Clientes y aliados.</b> Datos de contacto y datos necesarios para la relación comercial y contractual (representantes, facturación, interlocutores).</P>
        <P><b>Batería de Riesgo Psicosocial.</b> Cuando aplicamos la batería en una empresa cliente, tratamos los datos de los trabajadores evaluados: identificación, datos sociodemográficos y ocupacionales, y sus respuestas a los cuestionarios intralaboral, extralaboral y de estrés. Estas respuestas son <b>datos sensibles</b> (ver sección «Datos sensibles»).</P>
        <P><b>Plataforma Vigía SST.</b> Cuando se instala en las instalaciones de un cliente, la plataforma procesa imágenes captadas por cámaras para detectar condiciones de riesgo. En este caso el cliente es responsable de informar a las personas sobre la videovigilancia, y Consalud actúa como encargado del tratamiento por su cuenta.</P>
        <P>Este sitio web no utiliza cookies de analítica ni de publicidad.</P>
      </>
    ),
  },
  {
    id: "finalidades",
    title: "Para qué los usamos",
    body: (
      <UL items={[
        "Responder sus solicitudes de información, cotizaciones y demostraciones.",
        "Prestar los servicios contratados de seguridad y salud en el trabajo, asesoría, capacitación, auditoría y gestión ambiental.",
        "Aplicar, calificar y analizar la Batería de Riesgo Psicosocial, y elaborar el informe y los resultados de grupo para la empresa cliente.",
        "Operar la plataforma Vigía SST: generar alertas, evidencias y reportes de seguridad para el cliente.",
        "Gestionar la relación contractual, la facturación y las obligaciones legales, contables y tributarias.",
        "Enviar información sobre nuestros servicios, solo si usted lo autorizó. Puede pedir que dejemos de hacerlo en cualquier momento.",
      ]} />
    ),
  },
  {
    id: "sensibles",
    title: "Datos sensibles",
    body: (
      <>
        <P>Los datos relacionados con la salud y las respuestas a la Batería de Riesgo Psicosocial son datos sensibles. Por eso:</P>
        <UL items={[
          "Solo se tratan con el consentimiento informado, previo y expreso de cada trabajador, que se recoge antes de iniciar el cuestionario.",
          "Ningún titular está obligado a autorizar el tratamiento de datos sensibles ni a responder preguntas sobre ellos.",
          "La información individual está sometida a reserva profesional y solo la conoce el psicólogo evaluador, conforme a la Resolución 2646 de 2008.",
          "La empresa cliente recibe únicamente resultados de grupo; nunca respuestas ni puntajes individuales, ni resultados de grupos de menos de 5 personas.",
        ]} />
      </>
    ),
  },
  {
    id: "derechos",
    title: "Sus derechos",
    body: (
      <>
        <P>Como titular de los datos, usted tiene derecho a:</P>
        <UL items={[
          "Conocer, actualizar y rectificar sus datos personales.",
          "Solicitar prueba de la autorización que nos otorgó.",
          "Ser informado sobre el uso que hemos dado a sus datos.",
          "Revocar la autorización o pedir que suprimamos sus datos, cuando no exista un deber legal o contractual de conservarlos.",
          "Acceder gratuitamente a sus datos personales.",
          "Presentar quejas ante la Superintendencia de Industria y Comercio, una vez agotado el trámite de consulta o reclamo ante nosotros.",
        ]} />
      </>
    ),
  },
  {
    id: "procedimiento",
    title: "Cómo ejercer sus derechos",
    body: (
      <>
        <P>Escríbanos a <E k="correo" /> indicando su nombre, su documento de identidad, lo que solicita y un medio para responderle.</P>
        <UL items={[
          <><b>Consultas:</b> las respondemos en un máximo de diez (10) días hábiles, prorrogables por cinco (5) días hábiles más, informándole el motivo.</>,
          <><b>Reclamos</b> (corrección, actualización, supresión o incumplimiento): los atendemos en un máximo de quince (15) días hábiles, prorrogables por ocho (8) días hábiles más, informándole el motivo.</>,
        ]} />
        <P>Si los datos fueron recogidos para una empresa cliente (por ejemplo, en la Batería o en Vigía), podemos trasladar su solicitud a esa empresa como responsable y le informaremos de ello.</P>
      </>
    ),
  },
  {
    id: "seguridad",
    title: "Seguridad de la información",
    body: (
      <>
        <P>Aplicamos medidas técnicas, humanas y administrativas para proteger sus datos contra pérdida, consulta, uso o acceso no autorizado. Entre ellas:</P>
        <UL items={[
          "En la Batería de Riesgo Psicosocial, las respuestas se cifran en el dispositivo del trabajador y solo las puede abrir el psicólogo evaluador.",
          "Acceso por cuenta personal, con permisos según el rol de cada usuario.",
          "Conexiones cifradas (HTTPS) y copias de respaldo protegidas.",
        ]} />
      </>
    ),
  },
  {
    id: "terceros",
    title: "Proveedores y transferencias",
    body: (
      <>
        <P>No vendemos ni cedemos sus datos. Podemos compartirlos con proveedores que nos prestan servicios tecnológicos (alojamiento, envío de correos y formularios), que actúan como encargados y están obligados a protegerlos. Algunos pueden estar fuera de Colombia; en ese caso exigimos niveles adecuados de protección, conforme a la ley.</P>
        <P>También entregaremos datos cuando lo ordene una autoridad competente.</P>
      </>
    ),
  },
  {
    id: "conservacion",
    title: "Conservación",
    body: <P>Conservamos los datos solo durante el tiempo necesario para cumplir las finalidades descritas y los plazos que exige la ley (por ejemplo, los de conservación de la información de evaluaciones de riesgo psicosocial y los contables). Cumplido ese tiempo, los suprimimos o anonimizamos.</P>,
  },
  {
    id: "vigencia",
    title: "Vigencia y cambios",
    body: <P>Esta política rige desde el <E k="vigencia" />. Si la modificamos de forma sustancial, lo informaremos en este sitio antes de aplicar los cambios.</P>,
  },
];

/* ─────────────────────────── TÉRMINOS Y CONDICIONES ─────────────────────────── */

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "aceptacion",
    title: "Aceptación",
    body: <P>Al acceder y usar este sitio web usted acepta estos términos y condiciones. Si no está de acuerdo con ellos, le pedimos no usar el sitio.</P>,
  },
  {
    id: "quienes",
    title: "Quiénes somos",
    body: <P>Este sitio es operado por <b><E k="razonSocial" /></b> («Consalud»), identificada con NIT <E k="nit" />, con domicilio en <E k="domicilio" />.</P>,
  },
  {
    id: "uso",
    title: "Uso del sitio",
    body: (
      <>
        <P>El sitio tiene un fin informativo sobre nuestros servicios y productos. Usted se compromete a usarlo de forma lícita y, en particular, a no:</P>
        <UL items={[
          "Suministrar información falsa o de terceros sin su autorización en los formularios.",
          "Intentar acceder sin autorización a sistemas, cuentas o información de Consalud o de sus clientes.",
          "Introducir código malicioso o afectar el funcionamiento del sitio.",
          "Copiar o reutilizar los contenidos con fines comerciales sin autorización escrita.",
        ]} />
      </>
    ),
  },
  {
    id: "servicios",
    title: "Servicios y productos",
    body: (
      <>
        <P>La información sobre servicios, la plataforma Vigía SST y la Batería de Riesgo Psicosocial Digital es de carácter general y no constituye una oferta vinculante. Las condiciones, alcances, tiempos y precios de cada servicio se acuerdan en la propuesta o el contrato correspondiente.</P>
        <P>Las imágenes y vistas de las plataformas que se muestran en el sitio son ilustrativas y pueden usar datos de ejemplo.</P>
      </>
    ),
  },
  {
    id: "asesoria",
    title: "El contenido no reemplaza la asesoría",
    body: <P>Los contenidos del sitio no constituyen asesoría legal, médica ni psicológica para un caso particular. Para decisiones sobre su empresa o sus trabajadores, contáctenos y le daremos una orientación profesional a la medida.</P>,
  },
  {
    id: "propiedad",
    title: "Propiedad intelectual",
    body: <P>Las marcas, logotipos, nombres comerciales (incluidos Consalud y Vigía), textos, imágenes, diseños y software que aparecen en este sitio son de Consalud o de sus titulares, y están protegidos por las normas de propiedad intelectual. Su uso no le otorga ninguna licencia sobre ellos.</P>,
  },
  {
    id: "enlaces",
    title: "Enlaces a terceros",
    body: <P>El sitio puede contener enlaces a servicios de terceros, como WhatsApp. Consalud no controla esos servicios y no es responsable de sus contenidos ni de sus políticas de privacidad.</P>,
  },
  {
    id: "responsabilidad",
    title: "Responsabilidad",
    body: <P>Procuramos que el sitio esté disponible y que su información sea correcta y actual, pero no garantizamos que funcione sin interrupciones ni errores. En la medida que lo permita la ley, Consalud no responde por daños derivados del uso del sitio o de la imposibilidad de usarlo.</P>,
  },
  {
    id: "datos",
    title: "Datos personales",
    body: <P>El tratamiento de los datos que usted nos entregue se rige por nuestra <a href="/privacidad" className="underline font-bold text-[#05123e]">Política de privacidad y tratamiento de datos personales</a>.</P>,
  },
  {
    id: "cambios",
    title: "Cambios a estos términos",
    body: <P>Podemos actualizar estos términos en cualquier momento. La versión vigente es la publicada en este sitio, con su fecha de vigencia: <E k="vigencia" />.</P>,
  },
  {
    id: "ley",
    title: "Ley aplicable",
    body: <P>Estos términos se rigen por las leyes de la República de Colombia. Cualquier controversia se someterá a los jueces competentes de Bogotá D.C.</P>,
  },
  {
    id: "contacto",
    title: "Contacto",
    body: <P>Para cualquier inquietud sobre estos términos escríbanos a <E k="correo" /> o llámenos al <E k="telefono" />.</P>,
  },
];
