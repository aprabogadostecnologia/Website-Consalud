import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft, ArrowDown, QrCode, FileText, ClipboardCheck, Smartphone, ChartNoAxesColumn, Users,
  CalendarClock, MessageCircle, ShieldCheck, EyeOff, LockKeyhole, Plus,
} from "lucide-react";
import Footer from "../components/Footer";
import WavesBackground from "../components/WavesBackground";
import BateriaWaves from "../components/BateriaWaves";
import BateriaEmblem from "../components/BateriaEmblem";
import BateriaChecker from "../components/BateriaChecker";
import BateriaPhoneDemo from "../components/BateriaPhoneDemo";
import { usePageMeta } from "../hooks/usePageMeta";
import { DEMO_RANKING, RISK_LEVELS, WHATSAPP_BATERIA_URL } from "../data/bateria";
// @ts-ignore
import consaludWhiteLogo from "../assets/images/conSaludWhite.webp";

const CONTAINER = "w-full max-w-7xl xl:max-w-[1440px] mx-auto px-6 md:px-14 lg:px-16 2xl:px-24";
const H2 = "text-[clamp(2rem,4vw,3.5rem)] font-black tracking-tight leading-[1.04]";

// Las cinco respuestas del cuestionario, flotando a los lados del emblema.
const ANSWERS = [
  { text: "Siempre", className: "left-[9%] top-[13%]", delay: "0s" },
  { text: "Casi siempre", className: "left-[4%] top-[58%]", delay: "-2.4s" },
  { text: "Algunas veces", className: "right-[9%] top-[11%]", delay: "-1.2s" },
  { text: "Casi nunca", className: "right-[15%] top-[27%]", delay: "-4.1s" },
  { text: "Nunca", className: "right-[5%] top-[60%]", delay: "-5.5s" },
];

const HERO_FACTS = [
  { icon: Smartphone, label: "Sin cuentas ni apps" },
  { icon: ClipboardCheck, label: "Baremos oficiales" },
  { icon: FileText, label: "Informe firmado" },
  { icon: ChartNoAxesColumn, label: "Panel en línea" },
];

const STEPS = [
  { who: "Consalud", title: "Preparamos la medición", desc: "Registramos tu empresa y dejamos listo el código QR." },
  { who: "Tu empresa", title: "Compartes el QR", desc: "En un cartel o por enlace. Es tu única tarea operativa." },
  { who: "Tu equipo", title: "Responde en el celular", desc: "Tú ves el avance en vivo: 34 de 50. Si falta gente, el código se vuelve a abrir." },
  { who: "Consalud", title: "Calificamos", desc: "Un psicólogo especialista revisa y califica con los baremos oficiales." },
  { who: "Consalud", title: "Te entregamos todo", desc: "Informe firmado y panel en línea con los resultados de grupo." },
];

const DELIVERABLES = [
  { icon: FileText, title: "Informe PDF firmado", desc: "Método, resultados, análisis y recomendaciones, con la firma de un psicólogo con licencia en SST." },
  { icon: ChartNoAxesColumn, title: "Panel de resultados en línea", desc: "Nivel general, riesgo por área y las dimensiones que piden atención primero." },
  { icon: Users, title: "Perfil de tu gente", desc: "Edad, antigüedad, tipo de contrato y más, siempre en cifras de grupo." },
  { icon: CalendarClock, title: "Fecha de la próxima evaluación", desc: "Al año o a los dos años, según el riesgo que dé y la Resolución 2764 de 2022." },
];

const PRIVACY = [
  { icon: LockKeyhole, title: "Las respuestas viajan cifradas", desc: "Y solo las consulta el equipo de psicología, bajo reserva profesional." },
  { icon: EyeOff, title: "Grupos de mínimo 5 personas", desc: "Si un área es más pequeña, su resultado no se muestra." },
  { icon: Smartphone, title: "Nada queda en el celular", desc: "El formulario se borra al terminar o si la pantalla queda sin uso." },
];

const FAQS = [
  { q: "¿Mi empresa está obligada a hacerla?", a: "Sí. En Colombia los empleadores deben evaluar los factores de riesgo psicosocial (Resolución 2646 de 2008), y la Resolución 2764 de 2022 adoptó esta batería como instrumento de referencia." },
  { q: "¿Y si alguien no tiene celular o prefiere el papel?", a: "Puede contestar en papel y nuestro equipo lo digita. También sirve un celular o tableta compartidos: el formulario queda en blanco para la siguiente persona." },
  { q: "¿Qué pasa si no todos contestan el mismo día?", a: "Volvemos a abrir el mismo código QR otro día. Sirve el cartel que ya imprimiste." },
  { q: "¿La empresa puede ver lo que respondió cada persona?", a: "No. La empresa ve resultados de grupo. El único dato con nombre es la lista de quienes deben entrar al programa de vigilancia epidemiológica por estrés, sin sus respuestas ni sus puntajes." },
  { q: "¿Cuál es la diferencia entre la Forma A y la Forma B?", a: "La A es para jefaturas, profesionales y técnicos; la B, para auxiliares y operarios. La plataforma asigna la que corresponde según el cargo, no tienes que separar a nadie." },
];

function WhatsAppCta({ children, className = "" }: { children: string; className?: string }) {
  return (
    <a href={WHATSAPP_BATERIA_URL} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 min-h-14 px-8 rounded-full font-black text-base md:text-lg text-[#05123e] bg-[#F29A4C] hover:bg-[#ffb06a] hover:shadow-[0_8px_28px_rgba(242,154,76,0.4)] active:scale-[0.98] transition-all ${className}`}>
      <MessageCircle className="w-5 h-5" aria-hidden="true" /> {children}
    </a>
  );
}

export default function BateriaPage() {
  usePageMeta(
    "Batería de Riesgo Psicosocial digital | Consalud",
    "Aplica la Batería de Riesgo Psicosocial desde el celular con un código QR y recibe un informe firmado por un psicólogo especialista. Resolución 2764 de 2022."
  );

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-800 font-sans">
      <WavesBackground />

      {/* ── NAVBAR ── */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#05123e]/90 backdrop-blur-[12px] border-b border-[#F29A4C]/20 shadow-[0_8px_32px_rgba(5,18,62,0.3)]">
        <div className="w-full max-w-7xl xl:max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 h-[72px] flex items-center justify-between">
          <Link to="/" className="flex items-center select-none w-[170px] h-14" aria-label="Consalud, ir al inicio">
            <img src={consaludWhiteLogo} alt="" className="max-h-20 max-w-full object-contain" />
          </Link>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono font-black tracking-[0.2em] uppercase px-4 py-1.5 rounded-full border text-[#F29A4C] border-[#F29A4C]/30 bg-[#F29A4C]/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F29A4C]" />
              Batería Psicosocial Digital
            </div>
            <Link to="/" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-mono font-bold min-h-11">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Volver
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10 pt-[72px]">

        {/* ── HERO ── */}
        <section className="foco-claro relative isolate overflow-hidden bg-gradient-to-br from-[#05123e] via-[#0b2547] to-[#103960] text-white">
          <div className="pointer-events-none absolute left-1/2 top-[8%] -translate-x-1/2 w-[44rem] h-[30rem] max-w-full rounded-full bg-[#2b6cb0]/25 blur-3xl" aria-hidden="true" />
          <div className="hidden lg:block" aria-hidden="true">
            {ANSWERS.map((a) => (
              <span key={a.text} className={`animate-respuesta absolute ${a.className} px-5 py-2.5 rounded-full border border-white/20 bg-white/[0.06] text-white/60 text-base font-bold`} style={{ animationDelay: a.delay }}>
                {a.text}
              </span>
            ))}
          </div>
          <BateriaWaves />

          <div className={`${CONTAINER} relative z-10 min-h-[calc(100svh-72px)] pt-8 pb-28 md:pb-32 flex flex-col items-center justify-center text-center`}>
            <BateriaEmblem className="w-[clamp(8rem,23vh,15rem)]" />

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center">
              <h1 className="mt-[3vh] text-[clamp(2.1rem,min(6vw,9vh),5rem)] font-black tracking-tight leading-[1]">
                <span className="block">Batería de Riesgo</span>
                <span className="block text-[#F29A4C]">Psicosocial</span>
              </h1>
              <p className="mt-[2.2vh] text-[clamp(1.05rem,1.6vw,1.4rem)] text-white/90 font-semibold leading-snug max-w-2xl text-balance">
                Tu gente responde desde el celular. Tú recibes el informe firmado y sabes por dónde empezar a actuar.
              </p>
              <div className="mt-[3.2vh] flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <WhatsAppCta>Cotizar por WhatsApp</WhatsAppCta>
                <a href="#te-toca" className="inline-flex items-center justify-center gap-2 min-h-14 px-8 rounded-full font-bold text-base md:text-lg border border-white/35 hover:bg-white/10 transition-colors">
                  ¿A mi empresa ya le toca? <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <ul className="mt-[4vh] grid grid-cols-2 md:flex md:flex-wrap justify-center gap-x-9 gap-y-3 text-left">
              {HERO_FACTS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-sm md:text-base font-bold text-white">
                  <Icon className="w-5 h-5 shrink-0 text-[#F29A4C]" aria-hidden="true" /> {label}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── ¿YA TE TOCA? ── */}
        <section id="te-toca" className={`${CONTAINER} scroll-mt-[72px] py-20 md:py-28 grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start`}>
          <div>
            <h2 className={`${H2} text-[#05123e]`}>¿A tu empresa ya le toca?</h2>
            <p className="mt-5 text-lg text-slate-600 font-semibold leading-relaxed max-w-lg">
              La evaluación es obligatoria y se repite cada uno o dos años, según el riesgo que haya dado la última. Averígualo aquí en dos preguntas.
            </p>
          </div>
          <BateriaChecker />
        </section>

        {/* ── CÓMO FUNCIONA ── */}
        <section id="como-funciona" className="scroll-mt-[72px] bg-[#05123e] text-white">
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <h2 className={`${H2} max-w-4xl`}>Tú compartes un código QR. <span className="block text-[#F29A4C]">Del resto nos encargamos.</span></h2>
            <ol className="mt-14 grid lg:grid-cols-5 gap-y-9 gap-x-6">
              {STEPS.map((s, i) => {
                const yours = s.who === "Tu empresa";
                return (
                  <li key={s.title} className="relative pl-16 lg:pl-0">
                    {i < STEPS.length - 1 && <span className="absolute left-[23px] top-12 -bottom-9 w-0.5 bg-white/15 lg:left-12 lg:-right-6 lg:top-[23px] lg:bottom-auto lg:w-auto lg:h-0.5" aria-hidden="true" />}
                    <span className={`absolute left-0 top-0 lg:relative w-12 h-12 rounded-full grid place-items-center text-lg font-black ${yours ? "bg-[#F29A4C] text-[#05123e]" : "bg-[#103960] text-white border border-white/25"}`}>
                      {yours ? <QrCode className="w-6 h-6" aria-label="2" /> : i + 1}
                    </span>
                    <p className={`lg:mt-5 text-sm font-bold ${yours ? "text-[#F29A4C]" : "text-white/65"}`}>{s.who}</p>
                    <h3 className="mt-1 text-xl font-black leading-tight">{s.title}</h3>
                    <p className="mt-2 text-white/75 font-medium leading-relaxed">{s.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ── PRUÉBALO ── */}
        <section className={`${CONTAINER} py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center`}>
          <div className="lg:order-2">
            <h2 className={`${H2} text-[#05123e]`}>Contéstala como lo haría tu equipo</h2>
            <p className="mt-5 text-lg text-slate-600 font-semibold leading-relaxed max-w-xl">
              Escanean, firman el consentimiento con el dedo y responden. Las preguntas que no les aplican se saltan solas, y al final la plataforma avisa si quedó algo en blanco.
            </p>
            <p className="mt-5 text-lg text-slate-600 font-semibold leading-relaxed max-w-xl">
              Son tres cuestionarios: las condiciones del trabajo, la vida fuera de él y los síntomas de estrés.
            </p>
            <p className="mt-6 text-sm text-slate-600 font-medium max-w-xl">Preguntas de ejemplo, escritas para esta página. Aquí no se guarda lo que respondas.</p>
          </div>
          <BateriaPhoneDemo />
        </section>

        {/* ── RESULTADOS ── */}
        <section className="bg-white/50 border-y border-slate-200">
          <div className={`${CONTAINER} py-20 md:py-28`}>
            <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-center">
              <div>
                <h2 className={`${H2} text-[#05123e]`}>Sabes dónde intervenir primero</h2>
                <p className="mt-5 text-lg text-slate-600 font-semibold leading-relaxed max-w-lg">
                  El panel ordena lo que más está afectando a tu gente, para que el presupuesto de bienestar vaya a donde hace falta.
                </p>
                <div className="mt-8 flex gap-1.5 max-w-lg">
                  {RISK_LEVELS.map((r) => (
                    <div key={r.label} className="flex-1">
                      <div className="h-3 rounded-full" style={{ background: r.color }} />
                      <p className="mt-2 text-xs sm:text-sm font-bold text-slate-600">{r.label}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-500 font-medium">Los cinco niveles oficiales de riesgo.</p>
              </div>
              <figure>
                <ol className="grid gap-5">
                  {DEMO_RANKING.map((d, i) => (
                    <li key={d.name}>
                      <div className="flex items-end gap-3">
                        <div className="min-w-0 flex flex-col items-start sm:flex-row sm:items-center gap-x-3 gap-y-1.5">
                          {i === 0 && <span className="sm:order-2 text-sm font-black px-3 py-1 rounded-full bg-[#C62828]/10 text-[#C62828]">Empezar aquí</span>}
                          <span className={`font-black leading-tight text-[#05123e] ${i === 0 ? "text-2xl md:text-3xl" : "text-lg"}`}>{d.name}</span>
                        </div>
                        <span className={`ml-auto font-black tabular-nums text-[#05123e] ${i === 0 ? "text-3xl md:text-4xl" : "text-xl"}`}>{d.pct}%</span>
                      </div>
                      <div className={`mt-2 rounded-full bg-slate-200 overflow-hidden ${i === 0 ? "h-5" : "h-3"}`}>
                        <div className="h-full rounded-full bg-[#C62828]" style={{ width: `${d.pct}%`, opacity: i === 0 ? 1 : 0.55 }} />
                      </div>
                    </li>
                  ))}
                </ol>
                <figcaption className="mt-5 text-sm text-slate-500 font-medium">Porcentaje de personas en riesgo alto o muy alto. Datos de ejemplo.</figcaption>
              </figure>
            </div>

            <h3 className="mt-20 text-2xl md:text-3xl font-black tracking-tight text-[#05123e]">Lo que recibes</h3>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-14 gap-y-8">
              {DELIVERABLES.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="w-7 h-7 shrink-0 text-[#B9560A]" aria-hidden="true" />
                  <div>
                    <p className="text-lg font-black text-[#05123e] leading-tight">{title}</p>
                    <p className="mt-1.5 text-slate-600 font-medium leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── CONFIDENCIALIDAD ── */}
        <section className={`${CONTAINER} py-20 md:py-28`}>
          <div className="rounded-[2rem] bg-gradient-to-br from-[#05123e] to-[#103960] text-white p-8 md:p-14">
            <ShieldCheck className="w-10 h-10 text-[#F29A4C]" aria-hidden="true" />
            <h2 className={`${H2} mt-5 max-w-4xl`}>Tu gente responde con sinceridad porque sus respuestas están protegidas</h2>
            <ul className="mt-10 grid md:grid-cols-3 gap-8 md:gap-10">
              {PRIVACY.map(({ icon: Icon, title, desc }) => (
                <li key={title}>
                  <Icon className="w-6 h-6 text-[#F29A4C]" aria-hidden="true" />
                  <p className="mt-3 text-lg font-black leading-tight">{title}</p>
                  <p className="mt-2 text-white/75 font-medium leading-relaxed">{desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── PREGUNTAS ── */}
        <section className={`${CONTAINER} pb-20 md:pb-28 grid lg:grid-cols-[0.6fr_1.4fr] gap-8 lg:gap-16`}>
          <h2 className={`${H2} text-[#05123e]`}>Antes de decidir</h2>
          <div className="border-t border-slate-300">
            {FAQS.map((f) => (
              <details key={f.q} className="group border-b border-slate-300">
                <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg md:text-xl font-black text-[#05123e]">
                  {f.q}
                  <Plus className="w-5 h-5 shrink-0 text-[#B9560A] transition-transform group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="pb-6 max-w-2xl text-slate-600 font-medium leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── CIERRE ── */}
        <section className="foco-claro relative isolate overflow-hidden bg-gradient-to-br from-[#05123e] via-[#0b2547] to-[#103960] text-white">
          <BateriaWaves />
          <div className={`${CONTAINER} relative z-10 pt-20 pb-40 md:pt-24 md:pb-48 flex flex-col items-center text-center`}>
            <h2 className={`${H2} max-w-3xl`}>Cuéntanos cuántas personas son y te cotizamos</h2>
            <p className="mt-5 text-lg text-white/85 font-semibold max-w-xl">Te explicamos qué necesitas para empezar y resolvemos tus dudas con un asesor.</p>
            <WhatsAppCta className="mt-8">Cotizar por WhatsApp</WhatsAppCta>
          </div>
        </section>
      </main>

      <div className="relative z-10">
        <Footer whatsappUrl={WHATSAPP_BATERIA_URL} />
      </div>
    </div>
  );
}
