import { Link } from "react-router-dom";
import { Globe, FileText, ShieldCheck, Phone, MapPin, Mail, MessageCircle } from "lucide-react";
// @ts-ignore
import consaludWhiteLogo from "../assets/images/conSaludWhite.webp";
// @ts-ignore
import vigiaNewLogo from "../assets/images/vigia_newLogo.webp";

const LINKS = [
  { to: "/vigia", label: "Plataforma Vigía SST" },
  { to: "/bateria", label: "Batería de Riesgo Psicosocial" },
  { to: "/#sec-landing-1", label: "Quiénes somos y valores" },
  { to: "/#sec-landing-2", label: "Servicios y asesoría SG-SST" },
  { to: "/#sec-landing-4", label: "Contacto y preguntas frecuentes" },
];

interface FooterProps {
  whatsappUrl: string;
  variant?: "consalud" | "vigia";
}

export default function Footer({ whatsappUrl, variant = "consalud" }: FooterProps) {
  const isVigia = variant === "vigia";

  const topStripClass = isVigia
    ? "absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00ef89] to-transparent opacity-90"
    : "absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff8d2b] to-transparent opacity-90";
  const logoShadowClass = isVigia
    ? "h-40 w-auto object-contain filter drop-shadow-[0_2px_8px_rgba(0,239,137,0.3)]"
    : "h-40 w-auto object-contain filter drop-shadow-[0_2px_8px_rgba(255,141,43,0.3)]";
  const taglineAccentClass = isVigia ? "text-[#00ef89] font-black tracking-wide" : "text-[#ff8d2b] font-black tracking-wide";
  const headingIconClass = isVigia ? "w-3.5 h-3.5 text-[#00ef89]" : "w-3.5 h-3.5 text-[#ff8d2b]";
  const linkClass = isVigia
    ? "text-slate-200 hover:text-[#00ef89] active:text-[#00ef89] transition-colors duration-200 min-h-11 flex items-center gap-2 group font-medium"
    : "text-slate-200 hover:text-[#ff8d2b] active:text-[#ff8d2b] transition-colors duration-200 min-h-11 flex items-center gap-2 group font-medium";
  const linkDotClass = isVigia
    ? "w-1.5 h-1.5 rounded-full bg-[#00ef89]/60 group-hover:bg-[#00ef89] transition-colors"
    : "w-1.5 h-1.5 rounded-full bg-[#ff8d2b]/60 group-hover:bg-[#ff8d2b] transition-colors";
  const legalLinkClass = isVigia
    ? "min-h-11 flex items-center gap-1.5 text-slate-300 hover:text-[#00ef89] transition-colors"
    : "min-h-11 flex items-center gap-1.5 text-slate-300 hover:text-[#ff8d2b] transition-colors";
  const contactIconClass = isVigia ? "text-[#00ef89] shrink-0" : "text-[#ff8d2b] shrink-0";
  const mailLinkClass = isVigia
    ? "text-slate-100 hover:text-[#00ef89] transition-colors font-semibold underline decoration-dotted decoration-white/30 hover:decoration-[#00ef89]/80"
    : "text-slate-100 hover:text-[#ff8d2b] transition-colors font-semibold underline decoration-dotted decoration-white/30 hover:decoration-[#ff8d2b]/80";

  return (
    <footer className="w-full relative z-30 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 border-t border-white/15 pt-16 pb-12 px-6 md:px-14">

      {/* Subtle decorative glowing neon strip top */}
      <div className={topStripClass} />

      <div className="max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/10 p-1 lg:items-stretch">

          {/* Column 1: Brand & Status */}
          <div className="flex flex-col justify-start gap-5 lg:col-span-2">
            <div className="flex items-center gap-3">
              <img
                src={isVigia ? vigiaNewLogo : consaludWhiteLogo}
                alt={isVigia ? "Vigía Logo" : "Consalud Logo"}
                className={logoShadowClass}
              />
            </div>

            {isVigia && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">Un producto de</span>
                <img src={consaludWhiteLogo} alt="Consalud" className="h-10 w-auto object-contain opacity-90" />
              </div>
            )}

            <p className="text-sm text-slate-300 font-sans leading-relaxed font-semibold max-w-xs">
              Alineamos el cumplimiento de la normatividad con tecnología predictiva.<br />
              <span className={taglineAccentClass}>Respaldo metodológico, legal y psicológico para la excelencia organizacional.</span>
            </p>
          </div>

          {/* Column 2: Ecosistema Digital (Interactive Links) */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-100 font-mono flex items-center gap-2">
              <Globe className={headingIconClass} />
              Ecosistema Digital
            </h2>
            <ul className="text-sm text-slate-200 font-sans">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    <span className={linkDotClass} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* Column 4: Canales Directos */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-100 font-mono flex items-center gap-2">
              <Phone className={headingIconClass} />
              Enlace Directo
            </h2>

            <ul className="space-y-1.5 text-sm text-slate-200 font-sans">
              <li className="flex items-center gap-2 min-h-11 text-slate-200 leading-relaxed font-medium">
                <MapPin className={`w-4 h-4 ${contactIconClass}`} />
                <span>Oficina central: Ak 15 #88-66</span>
              </li>
              <li className="flex items-center gap-2 text-slate-200 font-medium">
                <Phone className={`w-4 h-4 ${contactIconClass}`} />
                <a href="tel:+573057883941" className={`${mailLinkClass} min-h-11 flex items-center`}>+57 305 788 3941</a>
              </li>
              <li className="flex items-center gap-2 text-slate-200 font-medium">
                <Mail className={`w-4 h-4 ${contactIconClass}`} />
                <a href="mailto:consalud@consultoresempresariales.com.co" className={`${mailLinkClass} min-h-11 flex items-center min-w-0 [overflow-wrap:anywhere]`}>
                  consalud@consultoresempresariales.com.co
                </a>
              </li>
            </ul>

            <div className="mt-auto pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full min-h-11 py-2.5 px-4 bg-emerald-700 hover:bg-emerald-600 active:scale-95 text-white text-xs font-mono tracking-wider font-extrabold uppercase rounded-lg shadow-lg shadow-emerald-950/30 transition-all duration-300 border border-emerald-500/40"
              >
                <MessageCircle className="w-4 h-4" />
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>

        </div>

        {/* Underfoot / Copyright bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-300 font-medium text-center">
          <span>© 2026 CONSALUD COLOMBIA TODOS LOS DERECHOS RESERVADOS.</span>
          <nav aria-label="Información legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 uppercase tracking-wider">
            <Link to="/terminos" className={legalLinkClass}>
              <FileText className="w-3.5 h-3.5" />
              Términos y condiciones
            </Link>
            <span className="hidden sm:block w-px h-3 bg-white/20" aria-hidden="true" />
            <Link to="/privacidad" className={legalLinkClass}>
              <ShieldCheck className="w-3.5 h-3.5" />
              Política de privacidad
            </Link>
          </nav>
        </div>

      </div>
    </footer>
  );
}
