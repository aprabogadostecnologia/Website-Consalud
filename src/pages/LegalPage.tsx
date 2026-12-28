import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, FileText, AlertTriangle } from "lucide-react";
import Footer from "../components/Footer";
import { WHATSAPP_URL } from "../data/contact";
import { usePageMeta } from "../hooks/usePageMeta";
import { PRIVACY_SECTIONS, TERMS_SECTIONS, LEGAL_IS_DRAFT, E } from "../data/legal";
// @ts-ignore
import consaludWhiteLogo from "../assets/images/conSaludWhite.webp";

const DOCS = {
  privacidad: {
    title: "Política de privacidad y tratamiento de datos personales",
    description: "Cómo Consalud recoge, usa y protege tus datos personales, y cómo ejercer tus derechos según la Ley 1581 de 2012.",
    eyebrow: "Ley 1581 de 2012",
    icon: <ShieldCheck className="w-6 h-6" />,
    sections: PRIVACY_SECTIONS,
    other: { to: "/terminos", label: "Términos y condiciones" },
  },
  terminos: {
    title: "Términos y condiciones de uso",
    description: "Condiciones de uso del sitio web de Consalud.",
    eyebrow: "Sitio web Consalud",
    icon: <FileText className="w-6 h-6" />,
    sections: TERMS_SECTIONS,
    other: { to: "/privacidad", label: "Política de privacidad" },
  },
} as const;

export default function LegalPage({ doc }: { doc: keyof typeof DOCS }) {
  const navigate = useNavigate();
  const d = DOCS[doc];

  usePageMeta(`${d.title} | Consalud`, d.description);

  // idx es la posición en el historial del sitio: en 0 no hay página anterior a la cual volver
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/"));

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-700 font-sans">
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#05123e]/95 backdrop-blur-[12px] border-b border-white/10">
        <div className="w-full max-w-7xl xl:max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 h-[72px] flex items-center justify-between">
          <Link to="/" className="flex items-center w-[170px] h-14" aria-label="Consalud, ir al inicio">
            <img src={consaludWhiteLogo} alt="" className="max-h-20 max-w-full object-contain" />
          </Link>
          <button onClick={goBack} className="min-h-11 flex items-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-mono font-bold cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Volver
          </button>
        </div>
      </header>

      <main className="pt-[72px]">
        <section className="bg-gradient-to-br from-[#05123e] to-[#103960] text-white">
          <div className="max-w-5xl mx-auto px-6 md:px-10 py-14 md:py-20">
            <div className="w-12 h-12 rounded-2xl grid place-items-center bg-[#ff8d2b]/15 text-[#ff8d2b] mb-5">{d.icon}</div>
            <p className="text-xs font-mono font-black tracking-[0.2em] uppercase text-[#ff8d2b] mb-2">{d.eyebrow}</p>
            <h1 className="text-[clamp(1.8rem,4vw,3rem)] font-black tracking-tight leading-[1.08] max-w-3xl">{d.title}</h1>
            <p className="mt-4 text-white/70 font-semibold">Vigente desde: <E k="vigencia" /></p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 md:px-10 py-12 md:py-16">
          {LEGAL_IS_DRAFT && (
            <div className="mb-10 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900 text-sm font-semibold">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <p>Borrador: hay datos del responsable por confirmar (marcados en amarillo). Complételos en <code>src/data/legal.tsx</code> antes de publicar.</p>
            </div>
          )}

          <div className="grid lg:grid-cols-[220px_1fr] gap-10">
            {/* Índice */}
            <nav className="hidden lg:block" aria-label="Contenido">
              <div className="sticky top-24">
                <p className="text-xs font-mono font-black tracking-[0.2em] uppercase text-slate-600 mb-3">Contenido</p>
                <ol className="space-y-2 text-sm">
                  {d.sections.map((s, i) => (
                    <li key={s.id}>
                      <Link to={`#${s.id}`} replace className="flex gap-2 text-slate-600 hover:text-[#05123e] font-semibold transition-colors">
                        <span className="text-slate-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>{s.title}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <article className="space-y-10">
              {d.sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-24">
                  <h2 className="text-xl font-black text-[#05123e] mb-3 flex gap-3">
                    <span className="text-naranja-texto tabular-nums">{i + 1}.</span>{s.title}
                  </h2>
                  <div className="space-y-3 leading-relaxed text-[15px] font-medium">{s.body}</div>
                </section>
              ))}

              <div className="pt-8 border-t border-slate-200 flex flex-wrap gap-4 text-sm font-bold">
                <Link to={d.other.to} className="text-[#05123e] underline underline-offset-4 hover:text-naranja-texto">{d.other.label} →</Link>
                <Link to="/" className="text-slate-600 hover:text-[#05123e]">Volver al inicio</Link>
              </div>
            </article>
          </div>
        </div>
      </main>

      <Footer whatsappUrl={WHATSAPP_URL} />
    </div>
  );
}
