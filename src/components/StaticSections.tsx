import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Award, CheckCircle, AlertCircle, ChevronDown, Activity, Heart, Building,
  Eye, Zap, Shield, Users, AlertTriangle, Leaf, GraduationCap, Scale, ClipboardCheck, X,
  BookOpen, MessageCircle, LoaderCircle
} from "lucide-react";
import Modal, { closeModal } from "./Modal";
import WavesBackground from "./WavesBackground";
import { whatsappUrl } from "../data/contact";
import { CONTACT_FIELDS, cleanPhone, sendContact, validateContact, type ContactData, type ContactErrors } from "../lib/contactForm";
import { scrollToSection } from "../lib/scrollToSection";
// @ts-ignore
import seguridadSaludBg from "../assets/images/seguridad&salud.webp";
// @ts-ignore
import outsourcingBg from "../assets/images/servicio outsourcing.webp";
// @ts-ignore
import gestionRiesgoBg from "../assets/images/Gestion de riesgo.webp";
// @ts-ignore
import gestionAmbientalBg from "../assets/images/gestion ambiental.webp";
// @ts-ignore
import capacitacionesBg from "../assets/images/capacitaciones.webp";
// @ts-ignore
import asesoriaLegalBg from "../assets/images/asesoriaLegal.webp";
// @ts-ignore
import auditoriaBg from "../assets/images/auditoria.webp";
// @ts-ignore
import bateriaBg from "../assets/images/bateriaSinFondo.webp";

interface StaticSectionsProps {
  playRetroChime: (type: "nav" | "click" | "info" | "transition") => void;
}

export interface ServiceItem {
  id: number;
  title: string;
  shortDesc: string;
  longDesc: string;
  colorType: "darkBlue" | "orange" | "cream" | "gradient";
  badge: string;
  benefits: string[];
  actionLabel: string;
  bgImage?: string;
  bgImageFit?: "cover" | "contain";
  /** Si existe, el botón de acción de la ventana lleva a esta página en vez de al formulario. */
  route?: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    title: "Seguridad y Salud en el Trabajo",
    shortDesc: "Sistemas de gestión integral para salvaguardar la integridad de tu capital humano y cumplir las normas de ley.",
    longDesc: "Acompañamos a tu organización en el diseño, implementación y administración completa del Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST), garantizando el cumplimiento riguroso de la Resolución 0312 y el Decreto 1072. Nos enfocamos en la reducción drástica del ausentismo laboral a través de la identificación de peligros, la evaluación proactiva de riesgos y la creación de un ambiente de trabajo seguro, saludable y altamente productivo.",
    colorType: "darkBlue",
    badge: "SG-SST & PREVENCIÓN",
    benefits: [
      "Diseño de profesiograma y matriz de riesgos completa",
      "Planes detallados de prevención de accidentes de trabajo",
      "Alineación estricta y blindada con la Resolución 0312",
      "Estructuración de copasst y comités de convivencia"
    ],
    actionLabel: "Cotizar SG-SST",
    bgImage: seguridadSaludBg,
  },
  {
    id: 2,
    title: "Servicio Outsourcing",
    shortDesc: "Tercerización idónea de profesionales altamente calificados para gestionar tus áreas de SST y bienestar corporativo.",
    longDesc: "Suministramos profesionales y tecnólogos competentes en administración de salud y gestión SST directo en tu empresa. Reduce costos fijos de reclutamiento, administración de personal y capacitación permanente con nuestro talento experto (médicos ocupacionales, ingenieros, prevencionistas y psicólogos organizacionales) quienes operan con el respaldo científico, metodológico y tecnológico de Consalud.",
    colorType: "orange",
    badge: "TALENTO ESPECIALIZADO",
    benefits: [
      "Soporte de médicos ocupacionales in-house o remotos",
      "Ingenieros de prevención y prevencionistas permanentes",
      "Reducción directa de costos operativos de contratación",
      "Garantía de continuidad en la cobertura del servicio"
    ],
    actionLabel: "Solicitar Outsourcing",
    bgImage: outsourcingBg,
  },
  {
    id: 3,
    title: "Gestión de Riesgo",
    shortDesc: "Identificación proactiva, análisis predictivo y mitigación de factores de riesgo crítico antes del siniestro.",
    longDesc: "Diseñamos estrategias preventivas avanzadas enfocadas en la resiliencia operativa de tu organización. Empleamos el Ecosistema Vigía para recopilar datos epidemiológicos continuos, evaluar amenazas biomecánicas, psicosociales o físicas, y formular matrices dinámicas que permiten tomar decisiones seguras en tiempo real y evitar reclamaciones o demandas laborales de alto impacto financiero.",
    colorType: "gradient",
    badge: "MONITOREO BIOMÉTRICO",
    benefits: [
      "Alertas tempranas de fatiga extrema y riesgo coronario",
      "Matrices de riesgo dinámicas actualizables con Big Data",
      "Medidas correctoras sobre higiene postural y ergonómica",
      "Prevención activa del burnout y estrés laboral severo"
    ],
    actionLabel: "Analizar Mis Riesgos",
    bgImage: gestionRiesgoBg,
  },
  {
    id: 4,
    title: "Gestión Ambiental",
    shortDesc: "Construcción de prácticas corporativas sostenibles con estricto apego regulatorio y ecológico.",
    longDesc: "Llevamos a tu organización hacia un modelo de desarrollo sostenible y carbono-neutro. Estructuramos e implementamos Programas de Gestión Integral de Residuos (PGIR), diseñamos planes de ahorro de recursos críticos (agua y energía) y realizamos auditorías ambientales exhaustivas para garantizar el cumplimiento riguroso de la normativa del Ministerio de Ambiente, protegiendo tanto tu entorno como tu reputación de marca.",
    colorType: "cream",
    badge: "SOSTENIBILIDAD VERDE",
    benefits: [
      "Alineación legal de licencias y permisos ante entes ambientales",
      "Diseño y puesta en marcha del Plan de Gestión de Residuos (PGIR)",
      "Optimización eco-eficiente de energía, agua y materias primas",
      "Reducción de huella de carbono sustentada con reportes"
    ],
    actionLabel: "Estructurar PGIR",
    bgImage: gestionAmbientalBg,
  },
  {
    id: 5,
    title: "Capacitaciones",
    shortDesc: "Programas de alto impacto pedagógico y certificación de brigadas, comités y cultura de autocuidado.",
    longDesc: "Modelos pedagógicos dinámicos ajustados a la realidad operativa de tu empresa. Formamos de manera certificada y oficial a tus Brigadas de Emergencia, COPASST, Comité de Convivencia y personal expuesto a riesgos críticos de trabajo. Fomentamos el autocuidado sólido y preventivo con metodologías de andragogía práctica que aumentan la retención de conocimientos.",
    colorType: "orange",
    badge: "EDUCACIÓN CERTIFICADA",
    benefits: [
      "Certificación formal válida ante inspectores del Ministerio",
      "Metodología andragógica práctica altamente interactiva",
      "Estructuración de Brigadas entrenadas para emergencias reales",
      "Firme sensibilización en salud física, mental y ergonomía"
    ],
    actionLabel: "Ver Catálogo de Cursos",
    bgImage: capacitacionesBg,
  },
  {
    id: 6,
    title: "Asesoría Legal",
    shortDesc: "Blindaje de excelencia jurídica corporativa ante requerimientos ministeriales o reparaciones en salud.",
    longDesc: "Protección jurídica altamente especializada para evitar sanciones directas, multas del Ministerio del Trabajo o costosas indemnizaciones por accidentes laborales. Nuestros abogados expertos estructuran defensas sólidas, redactan descargos ajustados al rigor legal colombiano y guían éticamente a las organizaciones y trabajadores ante la Superintendencia de Salud.",
    colorType: "darkBlue",
    badge: "DEFENSA JURÍDICA",
    benefits: [
      "Representación calificada ante entes de control laboral",
      "Soporte preventivo sólido frente a multas o pliegos de cargo",
      "Estructuración rigurosa de actas, descargos e impugnaciones",
      "Asesoramiento integral en fueros de salud y estabilidad"
    ],
    actionLabel: "Agendar Consulta Jurídica",
    bgImage: asesoriaLegalBg,
  },
  {
    id: 7,
    title: "Auditorías",
    shortDesc: "Exámenes críticos, objetivos e independientes para garantizar la madurez y efectividad de tus sistemas.",
    longDesc: "Evaluaciones sistemáticas e imparciales realizadas por auditores líderes con gran trayectoria en el sector corporativo. Analizamos la consistencia, efectividad y madurez formal del sistema SG-SST, preparando de manera segura a tu organización para inspecciones gubernamentales y asegurando una mejora continua robusta que sirva como escudo ante eventuales sanciones.",
    colorType: "cream",
    badge: "MEJORA OPERACIONAL",
    benefits: [
      "Simulación previa de auditorías ministeriales (blindaje)",
      "Reportes de hallazgos interactivos y fáciles de procesar",
      "Diseño de planes de acción correctiva orientados al negocio",
      "Validación objetiva e independiente de efectividad SST"
    ],
    actionLabel: "Programar Auditoría",
    bgImage: auditoriaBg,
  },
  {
    id: 8,
    title: "Batería de Riesgo Psicosocial",
    shortDesc: "Evaluación oficial y validada de factores psicosociales intralaborales, extralaborales y de estrés laboral.",
    longDesc: "Aplicamos la Batería de Instrumentos para la Evaluación de Factores de Riesgo Psicosocial del Ministerio de Trabajo de Colombia, herramienta de obligatorio cumplimiento bajo la Resolución 2646 de 2008. Evaluamos condiciones intralaborales (demandas del trabajo, control, liderazgo y relaciones), extralaborales (familia, tiempo fuera, situación económica) y niveles de estrés, entregando diagnósticos detallados y planes de intervención personalizados que protegen la salud mental de tu talento y blindan legalmente a tu organización.",
    colorType: "gradient",
    badge: "RESOLUCIÓN 2646",
    benefits: [
      "Aplicación digital certificada de la batería oficial del Ministerio",
      "Diagnóstico de factores intralaborales y extralaborales",
      "Informe ejecutivo con niveles de estrés y planes de intervención",
      "Cumplimiento normativo ante la Resolución 2646 de 2008"
    ],
    actionLabel: "Evaluar Riesgo Psicosocial",
    route: "/bateria",
    bgImage: bateriaBg,
    bgImageFit: "contain",
  }
];

export const renderServiceIcon = (id: number) => {
  switch (id) {
    case 1:
      return <Shield className="w-8 h-8" />;
    case 2:
      return <Users className="w-8 h-8" />;
    case 3:
      return <AlertTriangle className="w-8 h-8" />;
    case 4:
      return <Leaf className="w-8 h-8" />;
    case 5:
      return <GraduationCap className="w-8 h-8" />;
    case 6:
      return <Scale className="w-8 h-8" />;
    case 7:
      return <ClipboardCheck className="w-8 h-8" />;
    case 8:
      return <BookOpen className="w-8 h-8" />;
    default:
      return <Activity className="w-8 h-8" />;
  }
};

export const getServiceColors = (type: "darkBlue" | "orange" | "cream" | "gradient", isHovered: boolean) => {
  switch (type) {
    case "darkBlue":
      return {
        bg: "bg-[#05123e]",
        border: isHovered ? "border-[#ff8d2b]" : "border-[#05123e]/20",
        text: "text-white",
        desc: "text-slate-300",
        badge: "bg-[#05123e]/70 text-[#ff8d2b] border-[#ff8d2b]/40",
        iconWrapper: "bg-white/10 text-white border-white/10",
        btn: "bg-white text-[#05123e] hover:bg-[#ff8d2b] hover:text-white",
        glow: "shadow-[0_4px_20px_rgba(5,18,62,0.15)] hover:shadow-[0_20px_45px_rgba(5,18,62,0.4)]"
      };
    case "orange":
      return {
        bg: "bg-[#ff8d2b]",
        border: isHovered ? "border-white" : "border-[#ff8d2b]/20",
        text: "text-white",
        desc: "text-orange-50",
        badge: "bg-[#05123e]/70 text-white border-white/30",
        iconWrapper: "bg-white/20 text-white border-white/25",
        btn: "bg-[#05123e] text-white hover:bg-white hover:text-[#05123e]",
        glow: "shadow-[0_4px_20px_rgba(255,141,43,0.15)] hover:shadow-[0_20px_45px_rgba(255,141,43,0.4)]"
      };
    case "cream":
      return {
        bg: "bg-[#f5f3e6]",
        border: isHovered ? "border-[#ff8d2b]" : "border-[#e2dfc9]",
        text: "text-[#05123e]",
        desc: "text-slate-700",
        badge: "bg-[#05123e]/10 text-[#05123e] border-[#05123e]/20",
        iconWrapper: "bg-[#05123e]/10 text-[#05123e] border-[#05123e]/15",
        btn: "bg-[#05123e] text-white hover:bg-[#ff8d2b]",
        glow: "shadow-[0_4px_20px_rgba(245,243,230,0.3)] hover:shadow-[0_20px_45px_rgba(245,243,230,0.6)]"
      };
    case "gradient":
    default:
      return {
        bg: "bg-gradient-to-br from-[#05123e] to-[#ff8d2b]",
        border: isHovered ? "border-white" : "border-slate-800",
        text: "text-white",
        desc: "text-orange-50",
        badge: "bg-[#05123e]/70 text-white border-white/30",
        iconWrapper: "bg-white/10 text-white border-white/20",
        btn: "bg-white text-[#05123e] hover:bg-[#ff8d2b] hover:text-white",
        glow: "shadow-[0_4px_20px_rgba(255,141,43,0.15)] hover:shadow-[0_20px_45px_rgba(255,141,43,0.35)]"
      };
  }
};

const VALUES = [
  { icon: Heart, title: "Responsabilidad", text: "Bienestar integral y acompañamiento permanente en tus procesos, sin excepciones.", card: "bg-[#05123e] text-white", iconClass: "text-[#ff8d2b]", line: "bg-[#ff8d2b]" },
  { icon: Eye, title: "Integridad", text: "Transparencia absoluta, confidencialidad estricta y lealtad con tu empresa.", card: "bg-[#ff8d2b] text-[#05123e]", iconClass: "text-[#05123e]", line: "bg-[#05123e]" },
  { icon: Award, title: "Experiencia", text: "Respaldo de un grupo con más de 30 años de trayectoria, soporte académico y un equipo interdisciplinar idóneo.", card: "bg-[#f5f3e6] text-[#05123e] border border-slate-200", iconClass: "text-[#05123e]", line: "bg-[#05123e]" },
  { icon: Zap, title: "Adaptabilidad", text: "Soluciones a la medida que responden a cambios de normativas y exigencias del mercado.", card: "bg-gradient-to-br from-[#05123e] from-55% to-[#ff8d2b] text-white", iconClass: "text-white", line: "bg-white" },
];

const SERVICE_OPTIONS = [
  { value: "Seguridad y Salud en el Trabajo", label: "Seguridad y Salud en el Trabajo" },
  { value: "Servicio Outsourcing", label: "Servicio Outsourcing" },
  { value: "Software Vigía SST", label: "Software Vigía SST (producto digital)" },
  { value: "Batería Psicosocial Digital", label: "Batería de Riesgo Psicosocial (producto digital)" },
  { value: "Gestión de Riesgo", label: "Gestión de Riesgo (biológico, SST, etc.)" },
  { value: "Gestión Ambiental", label: "Gestión Ambiental" },
  { value: "Capacitaciones", label: "Capacitaciones y brigadas" },
  { value: "Asesoría Legal", label: "Asesoría Legal (Resolución 0312, etc.)" },
  { value: "Auditorías", label: "Auditorías y diagnósticos" },
];

const EMPTY_CONTACT: ContactData = {
  name: "",
  company: "",
  phone: "",
  email: "",
  serviceOfInterest: SERVICE_OPTIONS[0].value,
  consent: false,
};

const LABEL = "text-sm font-bold text-slate-700";
const fieldClass = (hasError: boolean) =>
  `w-full min-h-12 bg-slate-50 border text-base px-3.5 py-2.5 rounded-lg text-slate-900 placeholder:text-slate-500 focus:bg-white transition-colors ${
    hasError ? "border-red-600" : "border-slate-400 focus:border-[#05123e]"
  }`;

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm text-red-700 font-semibold">
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" /> {message}
    </p>
  );
}

const FAQS_DATA = [
  {
    id: "faq-1",
    q: "¿Quién es Consalud?",
    a: "Consalud hace parte de un grupo estratégico con más de 30 años de experiencia, respaldado por expertos en Derecho Laboral, Seguridad Social y Derecho Empresarial, además de una unidad especializada en intermediación de seguros y optimización de portafolios."
  },
  {
    id: "faq-2",
    q: "¿Qué servicios ofrece Consalud?",
    a: "Consalud trabaja sobre cinco líneas de acción: prevención de riesgos, formación en talento humano, aseguramiento del cumplimiento legal en SST, acompañamiento cercano y continuo, y cultura del cuidado organizacional."
  },
  {
    id: "faq-3",
    q: "¿Qué diferencia a Consalud de otras firmas de consultoría en SST?",
    a: "Su modelo de Soporte Académico y Profesional, el respaldo de un grupo empresarial con amplia trayectoria, soluciones a la medida (sin plantillas genéricas) y un enfoque centrado en la persona como eje de la intervención.",
  },
  {
    id: "faq-4",
    q: "¿Consalud trabaja temas de riesgo psicosocial?",
    a: "Sí, dentro de la línea de cultura del cuidado se incluye intervención en riesgo psicosocial, evaluación de clima de seguridad y programas de bienestar integrados."
  }
];
export default function StaticSections({ playRetroChime }: StaticSectionsProps) {
  const navigate = useNavigate();
  const [activeFaqId, setActiveFaqId] = useState<string | null>(null);
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceItem | null>(null);

  const [formData, setFormData] = useState<ContactData>(EMPTY_CONTACT);
  const [formErrors, setFormErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [successTicket, setSuccessTicket] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const sendingRef = useRef(false);

  useEffect(() => {
    if (successTicket) successRef.current?.focus();
  }, [successTicket]);

  const focusField = (name: string) => {
    const field = formRef.current?.elements.namedItem(name);
    if (field instanceof HTMLElement) field.focus();
  };

  const handleServiceCta = (serviceTitle: string) => {
    playRetroChime("transition");
    setSuccessTicket(null);
    setFormData(prev => ({ ...prev, serviceOfInterest: serviceTitle }));
    closeModal(() => {
      scrollToSection("contact-form");
      setTimeout(() => formRef.current?.querySelector<HTMLInputElement>('[name="name"]')?.focus({ preventScroll: true }), 800);
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const next = e.target instanceof HTMLInputElement && e.target.type === "checkbox"
      ? e.target.checked
      : name === "phone" ? cleanPhone(value) : value;
    setFormData(prev => ({ ...prev, [name]: next }));
    setFormErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sendingRef.current) return;

    const errors = validateContact(formData);
    setFormErrors(errors);
    const firstError = CONTACT_FIELDS.find((field) => errors[field]);
    if (firstError) {
      focusField(firstError);
      return;
    }

    playRetroChime("info");
    sendingRef.current = true;
    setStatus("sending");
    try {
      setSuccessTicket(await sendContact(formData));
      setStatus("idle");
      playRetroChime("transition");
    } catch (err) {
      console.error("No se pudo enviar el formulario:", err);
      setStatus("error");
    } finally {
      sendingRef.current = false;
    }
  };

  const resetForm = () => {
    playRetroChime("click");
    setFormData(EMPTY_CONTACT);
    setSuccessTicket(null);
    setTimeout(() => focusField("name"), 0);
  };

  // Si el envío falla, los mismos datos se pueden mandar por WhatsApp sin volver a escribirlos
  const fallbackWhatsapp = whatsappUrl(
    `Hola, soy ${formData.name.trim()} de ${formData.company.trim()}. Quiero solicitar asesoría sobre *${formData.serviceOfInterest}*.\nTeléfono: ${formData.phone}\nCorreo: ${formData.email.trim()}`
  );

  return (
    <div className="w-full relative z-30 bg-white border-t border-slate-200 shadow-2xl pt-6 flex flex-col items-center overflow-x-hidden">
      
      {/* Global single WavesBackground spanning all sections fluidly */}
      <WavesBackground />

      {/* 2. SECCIONES DE CONTENIDO ESTÁTICO (Hospital / SST / Legal) */}
            <motion.section
              id="sec-landing-2"
              className="w-full bg-transparent text-slate-950 py-10 scroll-mt-20 overflow-hidden relative flex justify-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >

              {/* Outer content container */}
              <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] px-6 md:px-14 lg:px-16 2xl:px-24 relative z-10 flex flex-col items-center">
                {/* Centered Section Header */}
                <div className="text-center max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto mb-10">
                  <div className="inline-flex items-center gap-1.5 bg-orange-500/10 text-naranja-texto font-bold font-mono text-xs tracking-[0.12em] sm:tracking-[0.25em] px-5 py-2 rounded-full border border-[#ff8d2b]/15 uppercase mb-6">
                    ✚ PORTAFOLIO CORPORATIVO INTEGRAL
                  </div>
                  <h2 className="text-4xl sm:text-5xl md:text-[58px] lg:text-[62px] xl:text-[70px] 2xl:text-[80px] font-black tracking-tight text-slate-900 mb-4 leading-none">
                    Nuestros <span className="text-naranja-titulo">Servicios</span>
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed max-w-2xl lg:max-w-4xl mx-auto font-sans font-semibold">
                    Consalud ofrece soluciones metodológicas y jurídicas avanzadas para garantizar el blindaje legal, la seguridad industrial y el bienestar de tu talento organizacional.
                  </p>
                </div>

                {/* 4+4 Service Cards Grid */}
                <div className="w-full mt-6 flex flex-col gap-5">
                  {[SERVICES_DATA.slice(0, 4), SERVICES_DATA.slice(4, 8)].map((row, rowIdx) => (
                    <div key={rowIdx} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                      {row.map((service) => {
                        const colors = getServiceColors(service.colorType, false);
                        return (
                          <button
                            key={service.id}
                            onClick={() => {
                              playRetroChime("click");
                              setActiveServiceModal(service);
                            }}
                            className={`group relative rounded-2xl border ${colors.border} ${service.bgImage && service.colorType === "orange" ? "bg-[#05123e]" : colors.bg} ${colors.glow} p-7 md:p-8 flex flex-col items-start gap-5 text-left transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer overflow-hidden min-h-[320px]`}
                          >
                            {/* Background image (optional) — no color overlay, sits below content */}
                            {service.bgImage && (
                              <img
                                src={service.bgImage}
                                alt=""
                                className={`absolute inset-0 w-full h-full object-center pointer-events-none select-none ${service.bgImageFit === "contain" ? "object-contain p-8" : "object-cover"}`}
                                style={{ opacity: 0.45 }}
                              />
                            )}
                            {/* Legibility scrim over the bg image — dark for dark cards, light for cream cards (dark text) */}
                            {service.bgImage && (
                              <div className={`absolute inset-0 pointer-events-none ${
                                service.colorType === "cream"
                                  ? "bg-gradient-to-t from-[#f5f3e6]/90 via-[#f5f3e6]/70 to-[#f5f3e6]/50"
                                  : "bg-gradient-to-t from-[#05123e]/90 via-[#05123e]/65 to-[#05123e]/45"
                              }`} />
                            )}
                            {/* Top accent line — always subtly visible */}
                            <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#ff8d2b] opacity-25 group-hover:opacity-100 transition-opacity duration-300" />

                            {/* Badge */}
                            <span className={`relative z-10 text-xs font-mono font-bold tracking-wider uppercase px-3 py-1.5 rounded-full border ${colors.badge}`}>
                              {service.badge}
                            </span>

                            {/* Icon */}
                            <div className={`relative z-10 p-3.5 rounded-2xl border ${colors.iconWrapper}`}>
                              {renderServiceIcon(service.id)}
                            </div>

                            {/* Title */}
                            <h3 className={`relative z-10 text-lg md:text-xl font-black leading-tight ${colors.text}`}>
                              {service.title}
                            </h3>

                            {/* Short desc */}
                            <p className={`relative z-10 text-sm md:text-base leading-relaxed flex-1 font-semibold ${colors.desc}`}>
                              {service.shortDesc}
                            </p>

                            {/* CTA */}
                            <span className={`relative z-10 inline-flex items-center gap-2 text-xs font-mono font-bold mt-2 px-4 py-2 rounded-full border transition-all duration-300 ${colors.text} border-current/40`}>
                              Ver detalle →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>

      {/* 3.5. SECCIÓN DEDICADA: QUIÉNES SOMOS & NUESTROS VALORES */}
      <motion.section
        id="sec-landing-1"
        className="w-full bg-transparent text-slate-950 py-10 scroll-mt-20 relative overflow-hidden flex justify-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >

        {/* Outer content container */}
        <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] px-6 md:px-14 lg:px-16 2xl:px-24 relative z-10 flex flex-col items-center">

          {/* Centered Header of Section */}
          <div className="text-center max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 bg-orange-500/10 text-naranja-texto font-bold font-mono text-xs tracking-[0.12em] sm:tracking-[0.25em] px-5 py-2 rounded-full border border-[#ff8d2b]/15 uppercase mb-6">
              ✚ QUIÉNES SOMOS & NUESTROS VALORES
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-[58px] lg:text-[62px] xl:text-[70px] 2xl:text-[80px] font-black tracking-tight text-slate-900 leading-tight mb-4">
              Expertos que simplifican la <span className="text-naranja-titulo">normativa SST</span>
            </h2>
            <p className="text-slate-600 font-sans text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed max-w-2xl lg:max-w-4xl mx-auto font-semibold">
              Desde 1998 en Bogotá, acompañamos a empresas colombianas con un modelo a la medida, equipo interdisciplinar, respaldo académico y cero improvisaciones.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 w-full mb-12">
            {VALUES.map(({ icon: Icon, title, text, card, iconClass, line }) => (
              <li key={title} className={`rounded-2xl p-7 xl:p-8 flex flex-col items-center text-center shadow-[0_12px_30px_rgba(5,18,62,0.15)] ${card}`}>
                <Icon className={`w-10 h-10 ${iconClass}`} aria-hidden="true" />
                <h3 className="mt-5 text-[22px] xl:text-[24px] font-extrabold tracking-wide">{title}</h3>
                <span className={`w-8 h-0.5 mt-3 mb-4 ${line}`} aria-hidden="true" />
                <p className="text-base xl:text-lg font-semibold leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          {/* Centered highlights / metrics row beneath the cards */}
          <div className="mt-16 w-full max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto border border-slate-100 rounded-3xl bg-slate-50/50 py-10 px-8 flex flex-col sm:flex-row items-center justify-around gap-8 text-center transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:border-transparent hover:bg-gradient-to-r hover:from-[#05123e] hover:to-[#103960] group cursor-default">
            <div className="flex flex-col items-center space-y-2">
              <span className="text-5xl md:text-6xl xl:text-7xl font-black text-naranja-titulo group-hover:text-white font-mono leading-none tracking-tight transition-colors duration-500">30+</span>
              <span className="text-xs xl:text-sm font-mono font-bold uppercase tracking-widest text-slate-600 group-hover:text-white transition-colors duration-500">años de experiencia del grupo</span>
            </div>
            <div className="h-10 w-px bg-slate-200 group-hover:bg-white/20 hidden sm:block transition-colors duration-500" />
            <div className="flex flex-col items-center space-y-2">
              <span className="text-5xl md:text-6xl xl:text-7xl font-black text-[#05123e] group-hover:text-white font-mono leading-none tracking-tight transition-colors duration-500">{SERVICES_DATA.length}</span>
              <span className="text-xs xl:text-sm font-mono font-bold uppercase tracking-widest text-slate-600 group-hover:text-white transition-colors duration-500">servicios especializados</span>
            </div>
            <div className="h-10 w-px bg-slate-200 group-hover:bg-white/20 hidden sm:block transition-colors duration-500" />
            <div className="flex flex-col items-center space-y-2">
              <span className="text-5xl md:text-6xl xl:text-7xl font-black text-naranja-titulo group-hover:text-white font-mono leading-none tracking-tight transition-colors duration-500">100%</span>
              <span className="text-xs xl:text-sm font-mono font-bold uppercase tracking-widest text-slate-600 group-hover:text-white transition-colors duration-500">soluciones a la medida</span>
            </div>
          </div>

        </div>
      </motion.section>

      {/* 4. SECCIÓN CONTACTO, RADICADO Y PREGUNTAS FRECUENTES (Asistencia / Support stops) */}
      <motion.section 
        id="sec-landing-4" 
        className="w-full bg-transparent text-slate-950 py-10 scroll-mt-20 overflow-hidden relative flex justify-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >

        {/* Outer content container */}
        <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] px-6 md:px-14 lg:px-16 2xl:px-24 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-stretch">
          
          {/* Left panel: Interactive FAQ list (Winery Catalog drawer Style) */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
            <div className="space-y-3 flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="inline-flex items-center gap-1.5 bg-orange-500/10 text-naranja-texto font-black font-mono text-xs tracking-[0.12em] sm:tracking-[0.25em] px-5 py-2 rounded-full border border-[#ff8d2b]/15 uppercase mb-6">
                💬 CANAL DE AYUDA DIRECTA
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] xl:text-[50px] 2xl:text-[58px] font-black tracking-tight text-slate-900 leading-tight">
                ¿Tienes dudas sobre <span className="text-naranja-titulo">Nosotros?</span>
              </h2>
            </div>

            {/* Accordion List */}
            <div className="flex flex-col gap-3">
              {FAQS_DATA.map((faq, index) => {
                const isOpen = activeFaqId === faq.id;
                return (
                  <div 
                    key={faq.id}
                    className={`relative rounded-xl border transition-all duration-500 overflow-hidden ${
                      isOpen 
                        ? "bg-white border-transparent shadow-lg shadow-[#05123e]/5 ring-1 ring-slate-100 scale-[1.01]" 
                        : "bg-slate-50/50 border-slate-200 hover:border-slate-300 hover:bg-slate-50 hover:scale-[1.002]"
                    }`}
                  >
                    {/* Active vertical accent gradient bar on the far-left border */}
                    {isOpen && (
                      <div className="absolute top-0 bottom-0 left-0 w-[4px] bg-gradient-to-b from-[#05123e] to-[#ff8d2b]" />
                    )}

                    <button
                      onClick={() => {
                        playRetroChime("click");
                        setActiveFaqId(isOpen ? null : faq.id);
                      }}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between p-4 -outline-offset-2 text-left cursor-pointer gap-3"
                    >
                      <div className="flex items-start gap-2.5">
                        {/* Styled index counter */}
                        <span className={`font-mono text-xs font-black tracking-wide shrink-0 pt-0.5 ${
                          isOpen ? "text-naranja-texto" : "text-slate-500"
                        }`}>
                          {String(index + 1).padStart(2, "0")}.
                        </span>
                        <span className={`text-[15px] xl:text-base font-black tracking-wide leading-snug ${
                          isOpen ? "text-[#05123e]" : "text-slate-700"
                        }`}>
                          {faq.q}
                        </span>
                      </div>
                      <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen ? "bg-[#ff8d2b]/15 text-naranja-texto rotate-180" : "bg-slate-200/50 text-slate-500"
                      }`}>
                        <ChevronDown className="w-3 h-3" />
                      </div>
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="px-4 pb-4 pt-1 pl-[36px] text-[15px] text-slate-600 leading-relaxed font-sans font-semibold border-t border-slate-100">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right panel: Modern Card & Form with 3D Tilt interaction */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center w-full">
            <div id="contact-form" className="relative rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-2xl overflow-hidden w-full max-w-[580px] mx-auto">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
                <div>
                  <p className="text-xs font-mono tracking-widest text-naranja-texto uppercase font-black">Hablemos</p>
                  <h2 className="text-xl font-black text-[#05123e] mt-0.5">Formulario de contacto</h2>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#f5f3e6] flex items-center justify-center text-naranja-texto border border-[#ff8d2b]/20">
                  <Building className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              {!successTicket ? (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                  <p className="text-sm text-slate-600">Todos los campos son obligatorios.</p>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className={LABEL}>Nombre completo</label>
                    <input
                      id="contact-name" type="text" name="name" autoComplete="name" required maxLength={100}
                      value={formData.name} onChange={handleInputChange} placeholder="Ej. Juan Paz"
                      aria-invalid={!!formErrors.name} aria-describedby={formErrors.name ? "error-name" : undefined}
                      className={fieldClass(!!formErrors.name)}
                    />
                    <FieldError id="error-name" message={formErrors.name} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-company" className={LABEL}>Empresa</label>
                      <input
                        id="contact-company" type="text" name="company" autoComplete="organization" required maxLength={120}
                        value={formData.company} onChange={handleInputChange} placeholder="Ej. Consalud S.A.S."
                        aria-invalid={!!formErrors.company} aria-describedby={formErrors.company ? "error-company" : undefined}
                        className={fieldClass(!!formErrors.company)}
                      />
                      <FieldError id="error-company" message={formErrors.company} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-phone" className={LABEL}>Teléfono o celular</label>
                      <input
                        id="contact-phone" type="tel" name="phone" autoComplete="tel" required
                        value={formData.phone} onChange={handleInputChange} placeholder="Ej. 3214567890"
                        aria-invalid={!!formErrors.phone} aria-describedby={formErrors.phone ? "error-phone" : undefined}
                        className={fieldClass(!!formErrors.phone)}
                      />
                      <FieldError id="error-phone" message={formErrors.phone} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className={LABEL}>Correo electrónico</label>
                    <input
                      id="contact-email" type="email" name="email" autoComplete="email" required maxLength={150}
                      value={formData.email} onChange={handleInputChange} placeholder="Ej. contacto@empresa.com"
                      aria-invalid={!!formErrors.email} aria-describedby={formErrors.email ? "error-email" : undefined}
                      className={fieldClass(!!formErrors.email)}
                    />
                    <FieldError id="error-email" message={formErrors.email} />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-service" className={LABEL}>Servicio de interés</label>
                    <select
                      id="contact-service" name="serviceOfInterest"
                      value={formData.serviceOfInterest} onChange={handleInputChange}
                      className={`${fieldClass(false)} cursor-pointer`}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-start gap-3">
                      <input
                        id="contact-consent" type="checkbox" name="consent" required
                        checked={formData.consent} onChange={handleInputChange}
                        aria-invalid={!!formErrors.consent} aria-describedby={formErrors.consent ? "error-consent" : undefined}
                        className="mt-0.5 w-5 h-5 shrink-0 accent-[#05123e] cursor-pointer"
                      />
                      <label htmlFor="contact-consent" className="text-sm text-slate-700 leading-relaxed">
                        Autorizo a Consalud a tratar mis datos personales para contactarme, según su{" "}
                        <a href="/privacidad" target="_blank" rel="noopener" className="font-bold text-[#05123e] underline underline-offset-2">
                          política de privacidad<span className="sr-only"> (se abre en otra pestaña)</span>
                        </a>.
                      </label>
                    </div>
                    <FieldError id="error-consent" message={formErrors.consent} />
                  </div>

                  <div className="pt-4 border-t border-slate-100 space-y-4">
                    <div role="alert">
                      {status === "error" && (
                        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
                          <p className="font-bold">No pudimos confirmar el envío de tu solicitud.</p>
                          <p className="mt-1">Tus datos siguen aquí. Inténtalo de nuevo o envíanos la misma información por WhatsApp.</p>
                          <a href={fallbackWhatsapp} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 min-h-11 px-5 rounded-xl font-bold text-white bg-green-700 hover:bg-green-800 transition-colors">
                            <MessageCircle className="w-4 h-4" aria-hidden="true" /> Enviar por WhatsApp
                          </a>
                        </div>
                      )}
                    </div>
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full min-h-12 py-3 px-5 rounded-xl text-base font-black text-[#05123e] bg-[#ff8d2b] hover:bg-[#ffa354] active:scale-[0.98] transition cursor-pointer disabled:cursor-wait disabled:opacity-80 inline-flex items-center justify-center gap-2"
                    >
                      {status === "sending" ? (
                        <><LoaderCircle className="w-5 h-5 animate-spin" aria-hidden="true" /> Enviando…</>
                      ) : status === "error" ? "Intentar de nuevo" : "Enviar solicitud"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-col items-center text-center py-6 gap-6">
                  <CheckCircle className="w-16 h-16 text-emerald-700" aria-hidden="true" />
                  <div className="space-y-2">
                    <h3 ref={successRef} tabIndex={-1} className="text-2xl font-extrabold text-[#05123e] outline-none">Recibimos tu solicitud</h3>
                    <p className="text-base text-slate-600 max-w-sm leading-relaxed mx-auto [overflow-wrap:anywhere]">
                      <strong className="text-slate-800">Te contactaremos pronto</strong> para hablar del servicio de {formData.serviceOfInterest} para {formData.company.trim()}.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl w-full max-w-sm">
                    <p className="text-sm text-slate-600">Código de tu solicitud</p>
                    <p className="mt-1 font-mono font-bold text-[#05123e] select-all">{successTicket}</p>
                  </div>
                  <button
                    onClick={resetForm}
                    className="min-h-11 px-6 border border-slate-400 text-[#05123e] hover:bg-slate-50 rounded-xl text-sm font-bold transition-colors cursor-pointer"
                  >
                    Enviar otra solicitud
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </motion.section>

      {/* Detalle del servicio */}
      {activeServiceModal && (
        <Modal label={activeServiceModal.title} onClose={() => setActiveServiceModal(null)} className="bg-white overflow-hidden">
              <div className={`h-3 w-full ${
                activeServiceModal.colorType === 'darkBlue' ? 'bg-[#05123e]' :
                activeServiceModal.colorType === 'orange' ? 'bg-[#ff8d2b]' :
                activeServiceModal.colorType === 'cream' ? 'bg-[#e2dfc9]' :
                'bg-gradient-to-r from-[#05123e] to-[#ff8d2b]'
              }`} />

              <div className="p-6 sm:p-10 space-y-7">
                {/* Header row */}
                <div className="flex items-start gap-4">
                  <div className="hidden sm:flex w-16 h-16 rounded-2xl items-center justify-center bg-slate-50 border border-slate-200 text-[#05123e] shrink-0 shadow-sm">
                    {renderServiceIcon(activeServiceModal.id)}
                  </div>
                  <div className="space-y-2 min-w-0 flex-1">
                    <p className="text-xs font-mono font-bold tracking-widest text-naranja-texto uppercase">
                      {activeServiceModal.badge}
                    </p>
                    <h2 className="text-2xl sm:text-4xl font-black text-[#05123e] tracking-tight leading-tight">
                      {activeServiceModal.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => closeModal()}
                    aria-label="Cerrar"
                    className="shrink-0 w-11 h-11 -mt-2 -mr-2 grid place-items-center rounded-full hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6" aria-hidden="true" />
                  </button>
                </div>

                {/* Extended Details Body */}
                <div className="space-y-4">
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans whitespace-pre-wrap font-semibold">
                    {activeServiceModal.longDesc}
                  </p>
                </div>

                {/* Key Benefits grid list */}
                <div className="pt-6 border-t border-slate-100">
                  <h3 className="text-xs font-mono tracking-wider text-slate-600 uppercase font-black mb-4">
                    Beneficios y especificaciones clave:
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeServiceModal.benefits.map((benefit, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-3 text-base text-slate-700 leading-snug">
                        <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="font-sans font-semibold">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions banner */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:items-center">
                  <button
                    onClick={() => {
                      if (activeServiceModal.route) {
                        playRetroChime("transition");
                        // Reemplaza la entrada del modal para que "atrás" vuelva a la lista de servicios
                        navigate(activeServiceModal.route, { replace: true });
                      } else {
                        handleServiceCta(activeServiceModal.title);
                      }
                    }}
                    className="flex-1 py-3.5 px-6 rounded-xl font-mono text-sm font-bold uppercase tracking-wide text-white bg-[#05123e] hover:bg-[#ff8d2b] hover:text-[#05123e] active:scale-[0.98] transition cursor-pointer text-center select-none"
                  >
                    {activeServiceModal.actionLabel} →
                  </button>

                  <a
                    href={`https://wa.me/573057883941?text=${encodeURIComponent(`Hola, quiero solicitar asesoría sobre el servicio de *${activeServiceModal.title}* de Consalud.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-mono text-sm font-bold uppercase tracking-wide text-white bg-green-700 hover:bg-green-800 active:scale-[0.98] transition cursor-pointer text-center select-none"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.118 1.525 5.847L.057 23.43a.75.75 0 0 0 .924.908l5.35-1.453A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.713 9.713 0 0 1-4.953-1.355l-.355-.21-3.668.996.984-3.74-.23-.375A9.713 9.713 0 0 1 2.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
                    </svg>
                    Escribir por WhatsApp
                  </a>

                  <button
                    onClick={() => closeModal()}
                    className="min-h-12 px-6 border border-slate-400 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition cursor-pointer"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
        </Modal>
      )}

    </div>
  );
}
