import React, { useEffect, useState, lazy, Suspense } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { Link, Navigate, Routes, Route, useNavigate } from "react-router-dom";

// Code-splitting: below-the-fold sections and the /vigia route load as separate chunks
const StaticSections = lazy(() => import("./components/StaticSections"));
const VigiaPage = lazy(() => import("./pages/VigiaPage"));
const BateriaPage = lazy(() => import("./pages/BateriaPage"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));
// @ts-ignore
import consaludWhiteLogo from "./assets/images/conSaludWhite.webp";
// @ts-ignore
import vigiaNewLogo from "./assets/images/vigia_newLogo.webp";
// @ts-ignore
import consaludHero1 from "./assets/images/consalud hero 1.webp";
// @ts-ignore
import consaludHero2 from "./assets/images/consalud hero2.webp";
// @ts-ignore
import vigiaRuedaTexto from "./assets/images/VIGIA_rueda_texto.svg";
// @ts-ignore
import vigiaRuedaCentro from "./assets/images/VIGIA_rueda_centro.svg";
// @ts-ignore
import vigiaFavicon from "./assets/images/vigia_favicon.svg";
import {
  ArrowRight, Brain, ShieldCheck, MessageCircle, Users, Camera, Cpu, BellRing, FileCheck,
  QrCode, Smartphone, LockKeyhole, FileText, Menu, X, Pause, Play
} from "lucide-react";
import Footer from "./components/Footer";
import BateriaEmblem from "./components/BateriaEmblem";
import BateriaWaves from "./components/BateriaWaves";
import { WHATSAPP_URL } from "./data/contact";
import { usePageMeta } from "./hooks/usePageMeta";
import { useRouteScroll } from "./hooks/useRouteScroll";
import { scrollToSection } from "./lib/scrollToSection";

// Los tonos al hacer clic están apagados: suenan sin que el visitante lo pida ni pueda silenciarlos.
const SOUND_ENABLED = false;

const BATERIA_FLOW = [
  { icon: <QrCode className="w-full h-full" />, label: "QR" },
  { icon: <Smartphone className="w-full h-full" />, label: "Celular" },
  { icon: <LockKeyhole className="w-full h-full" />, label: "Cifrado" },
  { icon: <FileText className="w-full h-full" />, label: "Informe" },
];

// Orden de los slides del hero
type HeroMode = "consalud" | "vigia" | "bateria";
const HERO_SLIDES: { id: HeroMode; label: string; activeClass: string; fillClass: string }[] = [
  { id: "consalud", label: "Consalud", activeClass: "bg-[#ff8d2b] text-[#05123e]", fillClass: "bg-black/15" },
  { id: "vigia", label: "Vigía", activeClass: "bg-[#05123e] text-white", fillClass: "bg-white/15" },
  { id: "bateria", label: "Batería", activeClass: "bg-[#103960] text-white", fillClass: "bg-white/15" },
];

const VIGIA_FLOW = [
  <Camera className="w-full h-full" />,
  <Cpu className="w-full h-full" />,
  <BellRing className="w-full h-full" />,
  <FileCheck className="w-full h-full" />,
];

const SECTIONS = [
  { index: 1, label: "servicios", logoBadge: "✚", targetId: "sec-landing-2" },
  { index: 2, label: "nosotros", logoBadge: "🛡️", targetId: "sec-landing-1" },
  { index: 3, label: "contacto", logoBadge: "💬", targetId: "sec-landing-4" }
];

export default function App() {
  useRouteScroll();

  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/vigia" element={<Suspense fallback={<div className="min-h-screen w-full bg-[#f7faf9]" />}><VigiaPage /></Suspense>} />
        <Route path="/bateria" element={<Suspense fallback={<div className="min-h-screen w-full bg-[#f6f8fb]" />}><BateriaPage /></Suspense>} />
        <Route path="/privacidad" element={<Suspense fallback={<div className="min-h-screen w-full bg-[#f6f8fb]" />}><LegalPage doc="privacidad" /></Suspense>} />
        <Route path="/terminos" element={<Suspense fallback={<div className="min-h-screen w-full bg-[#f6f8fb]" />}><LegalPage doc="terminos" /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<div className="min-h-screen w-full bg-[#05123e]" />}><NotFoundPage /></Suspense>} />
      </Routes>
    </MotionConfig>
  );
}

function HomePage() {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  usePageMeta(
    "Consalud | Seguridad y Salud en el Trabajo en Colombia",
    "Asesoría en Seguridad y Salud en el Trabajo para empresas en Colombia: SG-SST, riesgo psicosocial, capacitaciones, auditorías y asesoría legal. Desde 1998 en Bogotá."
  );

  // Carrusel del hero: avanza solo hasta que el visitante elige un slide o lo pausa
  const [heroMode, setHeroMode] = useState<HeroMode>("consalud");
  const [isHeroCycling, setIsHeroCycling] = useState(!reduceMotion);
  const [heroHasFocus, setHeroHasFocus] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState(-1);

  // Monitor coordinates and set states
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track page coordinates to highlight active navbar indices
  useEffect(() => {
    const handleActiveSelection = () => {
      // 120px offset to account for the header navbar height and margins
      const scrollPos = window.scrollY + 120;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.targetId);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const bottom = top + rect.height;
          if (scrollPos >= top && scrollPos < bottom) {
            setActiveSectionId(sec.index);
            break;
          }
        }
      }

      if (window.scrollY < window.innerHeight * 0.4) {
        setActiveSectionId(-1);
      }
    };
    window.addEventListener("scroll", handleActiveSelection, { passive: true });
    // Trigger initially so it starts with correct highlight if loaded mid-page
    handleActiveSelection();
    return () => window.removeEventListener("scroll", handleActiveSelection);
  }, []);

  const nextHeroSlide = () => {
    setHeroMode(curr => HERO_SLIDES[(HERO_SLIDES.findIndex(sl => sl.id === curr) + 1) % HERO_SLIDES.length].id);
  };

  // Fuera de la vista o con el foco dentro, el avance se detiene para no mover lo que se está leyendo
  const heroFillStyle: React.CSSProperties = {
    animationPlayState: heroHasFocus || scrollY > 80 ? "paused" : "running",
  };

  // Audio synthesizer chime
  const playRetroChime = (type: "nav" | "click" | "info" | "transition") => {
    if (!SOUND_ENABLED) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      if (type === "nav") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      } else if (type === "click") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      } else if (type === "transition") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(110, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(680, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      }
      
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      // Ignored autostart blocked
    }
  };

  const jumpToLandingSection = (targetId: string) => {
    setMobileMenuOpen(false);
    playRetroChime("transition");
    scrollToSection(targetId);
  };

  const selectHeroSlide = (id: HeroMode) => {
    setHeroMode(id);
    setIsHeroCycling(false);
    playRetroChime("click");
  };

  const renderPauseButton = () => (
    <button
      type="button"
      onClick={() => setIsHeroCycling((on) => !on)}
      aria-label={isHeroCycling ? "Pausar el cambio automático" : "Reanudar el cambio automático"}
      className="shrink-0 w-10 h-10 grid place-items-center rounded-full text-white bg-white/10 border border-white/20 lg:text-slate-600 lg:bg-transparent lg:border-transparent lg:hover:bg-slate-200/70 transition-colors cursor-pointer"
    >
      {isHeroCycling ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
    </button>
  );

  // Selector de slides en móvil y tablet: horizontal, debajo del texto de cada slide
  const renderMobileSlideSelector = (marginClass: string) => (
    <div role="group" aria-label="Elegir producto" className={`flex lg:hidden items-center gap-2 max-w-md ${marginClass}`}>
      {HERO_SLIDES.map((sl) => (
        <button
          key={sl.id}
          onClick={() => selectHeroSlide(sl.id)}
          aria-pressed={heroMode === sl.id}
          className={`relative flex-1 min-h-11 px-2 rounded-full text-xs font-mono font-black tracking-wide uppercase overflow-hidden transition-colors duration-300 cursor-pointer ${
            heroMode === sl.id ? `${sl.activeClass} border border-white/40 shadow-sm` : "bg-white/10 text-white border border-white/20"
          }`}
        >
          {heroMode === sl.id && isHeroCycling && (
            <span
              className={`absolute inset-0 ${sl.fillClass} origin-left pointer-events-none animate-hero-avance-x`}
              style={heroFillStyle}
              onAnimationEnd={nextHeroSlide}
            />
          )}
          <span className="relative z-10">{sl.label}</span>
        </button>
      ))}
      {renderPauseButton()}
    </div>
  );

  return (
    <div className="relative min-h-screen w-full bg-white text-slate-800 font-sans selection:bg-[#ff8d2b]/20 selection:text-slate-900">

      {/* GLASSMORPHIC FIXED NAVBAR: Full-width Apple-style premium bar with elegant rounded bottom edge */}
      <div className="fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 pointer-events-auto">
        <header className={`w-full backdrop-blur-[12px] backdrop-saturate-[200%] border-b border-white/[0.125] text-white shadow-[0_12px_40px_rgba(0,0,0,0.25)] relative overflow-hidden transition-all duration-300 rounded-none ${
          scrollY > 250
            ? "bg-[#05123e]/95 border-b-white/[0.15]"
            : "bg-[#05123e]/75 border-b-white/[0.12]"
        }`}>
          <div className="w-full max-w-7xl xl:max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-6 md:px-10 lg:px-16 2xl:px-24 flex items-center justify-between transition-all duration-300 h-[72px]">

            {/* Logo Brand Identifier */}
            <Link to="/" aria-label="Consalud, ir al inicio" className="flex items-center gap-3 group select-none shrink-0">
              <div className="relative flex items-center justify-center transition-all duration-300 group-hover:scale-105 w-[150px] sm:w-[200px] h-14">
                <img 
                  src={consaludWhiteLogo} 
                  alt="" 
                  className="absolute max-w-full max-h-20 object-contain filter drop-shadow-sm transition-all duration-300 opacity-100 scale-100" 
                  referrerPolicy="no-referrer"
                />
              </div>
            </Link>

            {/* Navigation link triggers linked to static page anchors */}
            <nav aria-label="Secciones" className="hidden lg:flex items-center gap-7 xl:gap-9 select-none">
              {SECTIONS.map((sec) => {
                const isActive = activeSectionId === sec.index;
                return (
                  <button
                    key={sec.index}
                    onClick={() => jumpToLandingSection(sec.targetId)}
                    className={`relative py-2 px-0.5 text-[15px] font-mono tracking-widest uppercase transition-colors duration-300 cursor-pointer ${
                      isActive 
                        ? "text-white font-bold" 
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span>{sec.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeAppleNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 to-[#ff8d2b]"
                        transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Control widgets panel */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">

              {/* VIGIA Interactive Action Button */}
              <button
                onClick={() => {
                  playRetroChime("click");
                  navigate("/vigia");
                }}
                aria-label="Conocer la Plataforma Vigía SST"
                className={`shrink-0 flex items-center justify-center gap-2 min-h-11 rounded-full border px-3.5 py-1.5 backdrop-blur-md select-none transition-all duration-300 cursor-pointer active:scale-95 group shadow-sm hover:shadow-md ${
                  scrollY > 100
                    ? "bg-[#00ef89]/10 border-[#00ef89]/80 hover:border-[#00ef89] hover:bg-[#00ef89]/15"
                    : "bg-[#05123e]/40 border-[#00ef89]/60 hover:border-[#00ef89] hover:bg-[#05123e]/70"
                }`}
                title="Ir a Software VIGÍA SST"
              >
                <img
                  src={vigiaNewLogo}
                  alt=""
                  className="h-5 w-auto max-w-none object-contain brightness-100 drop-shadow-[0_2px_4px_rgba(0,239,137,0.25)]"
                  referrerPolicy="no-referrer"
                />
              </button>

              {/* WhatsApp Contact Button (Desktop/Tablet) */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playRetroChime("click")}
                className="hidden md:flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-1.5 backdrop-blur-md select-none transition-all duration-300 cursor-pointer active:scale-95 group shadow-sm hover:shadow-md bg-white/5 border-[#25D366]/40 text-[#25D366] hover:border-[#25D366] hover:bg-[#25D366]/15 hover:text-white hover:shadow-[0_4px_12px_rgba(37,211,102,0.25)]"
                title="Contactar por WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform duration-300" />
                <span className="text-xs font-bold tracking-wide">WhatsApp</span>
              </a>

              {/* Mobile Hamburger button Toggle */}
              <button
                onClick={() => {
                  playRetroChime("click");
                  setMobileMenuOpen(!mobileMenuOpen);
                }}
                aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden w-11 h-11 grid place-items-center rounded-lg transition-all cursor-pointer bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
              </button>

            </div>
          </div>

          {/* Mobile Dropdown side Drawer */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:hidden border-t border-white/5 bg-slate-950/95 backdrop-blur-lg px-6 py-4 flex flex-col gap-3.5 shadow-2xl"
            >
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-mono tracking-widest text-[#ff8d2b] uppercase font-bold mb-1">SECCIONES</span>
                {SECTIONS.map((sec) => (
                  <button
                    key={sec.index}
                    onClick={() => jumpToLandingSection(sec.targetId)}
                    className={`flex items-center justify-between min-h-11 px-3.5 rounded-xl transition-all duration-300 text-left cursor-pointer ${
                      activeSectionId === sec.index ? "bg-white/10 text-white font-bold border-l-4 border-[#ff8d2b]" : "text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    <span className="text-sm font-mono tracking-wider uppercase">{sec.label}</span>
                    <span className="text-xs" aria-hidden="true">{sec.logoBadge}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </header>
      </div>

      {/* 1. HERO SECTION: 50/50 split layout */}
      <main>
      <section
        aria-label="Presentación"
        onFocus={(e) => setHeroHasFocus(e.target.matches(":focus-visible"))}
        onBlur={() => setHeroHasFocus(false)}
        className="foco-claro relative min-h-[88svh] lg:min-h-screen w-full flex flex-col overflow-hidden shrink-0"
      >

        {/* ── CONSALUD: full-width photo layout ── */}
        {heroMode === "consalud" && (
          <>
            {/* Photo background — hero2 + lighter overlay to preserve resolution */}
            <div className="absolute inset-0 z-0">
              <img src={consaludHero2} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-[#05123e]/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-[#05123e]/90 lg:via-[#05123e]/65 lg:to-[#05123e]/40" />
              <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#05123e]/70 to-transparent" />
            </div>

            {/* Main text + logo card — centered vertically in available space above strip */}
            <motion.div
              key="consalud-layout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative z-30 flex-1 flex items-center pt-[104px] pb-10"
            >
              <div className="w-full px-6 md:px-14 lg:pl-16 lg:pr-28 2xl:pl-24 2xl:pr-32 flex items-center justify-between gap-10">

                {/* Left: text + CTA */}
                <div className="max-w-xl lg:max-w-2xl">
                  <span className="text-xs sm:text-sm font-mono font-black tracking-[0.15em] sm:tracking-[0.25em] uppercase text-[#ff8d2b] block mb-[clamp(0.5rem,1.5vh,1rem)]">
                    ALIADO VITAL SST · BOGOTÁ · DESDE 1998
                  </span>
                  <h1 className="text-[clamp(2.25rem,min(6vw,10vh),4.25rem)] font-black tracking-tight text-white leading-[0.94] mb-[clamp(0.5rem,1.5vh,1rem)]">
                    Tu Aliado Estratégico en <span className="text-[#ff8d2b]">SST</span>
                  </h1>
                  <p className="text-white/90 text-[clamp(1rem,min(1.8vw,3vh),1.375rem)] font-sans font-semibold leading-relaxed max-w-xl mb-[clamp(0.75rem,2vh,1.75rem)]">
                    Protegemos a tu equipo y tu empresa con soluciones a la medida, sin improvisaciones, con respaldo académico y experiencia en
                    el mercado colombiano de salud ocupacional. <span className="text-[#ff8d2b] font-bold">¡Tu tranquilidad es nuestra prioridad!</span>
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => jumpToLandingSection("sec-landing-4")}
                      className="inline-flex items-center justify-center gap-2 min-h-12 px-8 rounded-full bg-[#ff8d2b] text-[#05123e] font-black text-base md:text-lg hover:bg-[#ffa354] transition-colors shadow-lg cursor-pointer active:scale-[0.97]"
                    >
                      Solicitar asesoría <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      onClick={() => jumpToLandingSection("sec-landing-2")}
                      className="inline-flex items-center justify-center min-h-12 px-8 rounded-full border border-white/50 text-white font-bold text-base md:text-lg hover:bg-white/10 transition-colors cursor-pointer active:scale-[0.97]"
                    >
                      Ver servicios
                    </button>
                  </div>

                  {renderMobileSlideSelector("mt-6")}
                </div>

                {/* Right: Consalud logo card */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden lg:flex shrink-0 w-80 xl:w-96 pointer-events-none select-none"
                >
                  <div className="w-full rounded-3xl bg-white/10 border border-white/25 backdrop-blur-md flex flex-col items-center justify-center p-12 shadow-2xl relative overflow-hidden" style={{ minHeight: "min(320px, calc(100vh - 380px))" }}>
                    {/* Corner accents */}
                    <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#ff8d2b]/70 rounded-tl" />
                    <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#ff8d2b]/70 rounded-tr" />
                    <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#ff8d2b]/70 rounded-bl" />
                    <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#ff8d2b]/70 rounded-br" />
                    <img
                      src={consaludHero1}
                      alt="Consalud"
                      className="w-full h-auto object-contain filter drop-shadow-[0_4px_24px_rgba(255,255,255,0.25)]"
                      style={{ maxHeight: "max(140px, calc(100vh - 460px))" }}
                    />
                  </div>
                </motion.div>

              </div>
            </motion.div>

            {/* Accesos directos: solo desde tablet */}
            <div className="hidden md:grid relative z-30 border-t border-white/20 grid-cols-4">
              <button
                onClick={() => { playRetroChime("nav"); jumpToLandingSection("sec-landing-2"); }}
                className="group flex flex-col gap-2 p-4 md:p-5 border-r border-white/20 hover:bg-white/10 transition-all duration-300 text-left backdrop-blur-sm cursor-pointer"
              >
                <ShieldCheck className="w-6 h-6 md:w-7 md:h-7 text-[#ff8d2b]" />
                <span className="text-white font-bold text-sm md:text-base leading-snug">Seguridad y Salud en el Trabajo</span>
                <span className="text-[#ff8d2b] font-bold group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
              <button
                onClick={() => { playRetroChime("nav"); jumpToLandingSection("sec-landing-1"); }}
                className="group flex flex-col gap-2 p-4 md:p-5 border-r border-white/20 hover:bg-white/10 transition-all duration-300 text-left backdrop-blur-sm cursor-pointer"
              >
                <Users className="w-6 h-6 md:w-7 md:h-7 text-[#ff8d2b]" />
                <span className="text-white font-bold text-sm md:text-base leading-snug">Nosotros</span>
                <span className="text-[#ff8d2b] font-bold group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
              <button
                onClick={() => { playRetroChime("click"); navigate("/bateria"); }}
                className="group flex flex-col gap-2 p-4 md:p-5 border-r border-white/20 hover:bg-white/10 transition-all duration-300 text-left backdrop-blur-sm cursor-pointer"
              >
                <Brain className="w-6 h-6 md:w-7 md:h-7 text-[#ff8d2b]" />
                <span className="text-white font-bold text-sm md:text-base leading-snug">Batería Psicosocial</span>
                <span className="text-[#ff8d2b] font-bold group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
              <button
                onClick={() => { playRetroChime("nav"); jumpToLandingSection("sec-landing-4"); }}
                className="group flex flex-col gap-2 p-4 md:p-5 hover:bg-white/10 transition-all duration-300 text-left backdrop-blur-sm cursor-pointer"
              >
                <MessageCircle className="w-6 h-6 md:w-7 md:h-7 text-[#ff8d2b]" />
                <span className="text-white font-bold text-sm md:text-base leading-snug">Contacto</span>
                <span className="text-[#ff8d2b] font-bold group-hover:translate-x-1 transition-transform duration-200">→</span>
              </button>
            </div>
          </>
        )}
 
        {/* ── VIGÍA: full photo background + centered card ── */}
        {heroMode === "vigia" && (
          <>
            {/* Flat gradient background + dotted texture, matching the new Vigía brand sheet */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0a1830] via-[#10263a] to-[#0c3a30] overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle,rgba(56,189,248,0.6)_1px,transparent_1px)] [background-size:24px_24px]"
                style={{ WebkitMaskImage: "linear-gradient(to bottom, black, transparent 65%)", maskImage: "linear-gradient(to bottom, black, transparent 65%)" }}
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(circle,rgba(0,239,137,0.55)_1px,transparent_1px)] [background-size:22px_22px]"
                style={{ WebkitMaskImage: "linear-gradient(to top, black, transparent 55%)", maskImage: "linear-gradient(to top, black, transparent 55%)" }}
              />
            </div>

            {/* Main content — mirrors Consalud layout */}
            <motion.div
              key="vigia-layout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative z-30 flex-1 flex items-center pt-[104px] pb-10"
            >
              <div className="w-full px-6 md:px-14 lg:pl-16 lg:pr-28 2xl:pl-24 2xl:pr-32 flex items-center justify-between gap-10">

                {/* Left: logo + tagline + description card + flow-of-action */}
                <div className="min-w-0 max-w-xl md:max-w-3xl">
                  <div className="flex items-center gap-3 md:gap-5 mb-[clamp(0.35rem,1vh,0.6rem)] md:mb-[clamp(0.75rem,2vh,1.25rem)]">
                    <img
                      src={vigiaFavicon}
                      alt=""
                      className="h-[clamp(1.75rem,6vw,2.5rem)] md:h-[clamp(3.5rem,min(8vw,10vh),6rem)] w-auto object-contain shrink-0"
                    />
                    <img
                      src={vigiaNewLogo}
                      alt="VIGÍA"
                      className="h-[clamp(2rem,7.5vw,3.25rem)] md:h-[clamp(5rem,min(11vw,13.5vh),8.5rem)] w-auto object-contain filter drop-shadow-[0_2px_16px_rgba(0,239,137,0.3)]"
                    />
                  </div>
                  <span className="lg:hidden text-xs sm:text-sm md:text-base font-mono font-black tracking-[0.15em] uppercase text-white/75 block mb-[clamp(1rem,2.5vh,1.5rem)]">
                    Siempre presente. Siempre alerta.
                  </span>

                  {/* Description text — no frame, just weightier type over the hero background */}
                  <div className="relative mb-[clamp(0.85rem,2vh,1.25rem)] md:mb-[clamp(1.75rem,3.5vh,2.5rem)]">
                    <p className="relative text-white text-sm sm:text-base md:text-[clamp(1.25rem,1.9vw,1.65rem)] font-sans font-bold leading-relaxed mb-3 md:mb-5">
                      Vigía alerta antes del incidente. Cámaras con inteligencia artificial colombiana e ingeniería alemana, todo trabajando para que ningún trabajador salga lastimado.
                    </p>
                    <div className="relative flex items-center gap-3 md:gap-5">
                      <span className="text-xs sm:text-sm md:text-[clamp(0.95rem,1.3vw,1.15rem)] font-mono font-black tracking-[0.15em] uppercase text-white/75">
                        Colombia × Alemania
                      </span>
                      <span className="w-px h-5 md:h-8 bg-white/15 shrink-0" />
                      {/* Colombia × Alemania flag badges */}
                      <div className="relative flex items-center justify-center w-[3.25rem] h-[2rem] md:w-[5rem] md:h-[3rem] shrink-0">
                        <div className="absolute left-0 w-8 h-8 md:w-12 md:h-12 rounded-full overflow-hidden border border-[#f8fbfa]/70 flex flex-col">
                          <div className="h-1/2 bg-[#FCD116]" />
                          <div className="h-1/4 bg-[#003893]" />
                          <div className="h-1/4 bg-[#CE1126]" />
                        </div>
                        <div className="absolute right-0 w-8 h-8 md:w-12 md:h-12 rounded-full overflow-hidden border border-[#00ef89]/80 flex flex-col">
                          <div className="h-1/3 bg-[#0a0a0a]" />
                          <div className="h-1/3 bg-[#DD0000]" />
                          <div className="h-1/3 bg-[#FFCE00]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Flujo de acción */}
                  <div>
                    <p className="text-xs md:text-[clamp(0.8rem,1.1vw,1rem)] font-mono font-black tracking-[0.2em] text-[#00ef89] uppercase mb-2.5 md:mb-4">
                      Flujo de Acción
                    </p>
                    <div className="flex items-center gap-2 md:gap-4">
                      {VIGIA_FLOW.map((icon, i) => (
                        <React.Fragment key={i}>
                          <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-[clamp(3.5rem,6vw,4.75rem)] md:h-[clamp(3.5rem,6vw,4.75rem)] p-2 md:p-3.5 rounded-lg md:rounded-xl border border-[#00ef89]/40 bg-[#00ef89]/10 flex items-center justify-center text-[#00ef89] shrink-0">
                            {icon}
                          </div>
                          {i < VIGIA_FLOW.length - 1 && (
                            <span className="text-[#00ef89]/50 font-black text-base md:text-[clamp(1.5rem,2.2vw,2rem)] shrink-0">+</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {renderMobileSlideSelector("mt-6")}

                  {/* Mobile CTA — the desktop CTA lives under the wheel badge on the right */}
                  <button
                    onClick={() => { playRetroChime("click"); navigate("/vigia"); }}
                    className="lg:hidden mt-5 min-h-12 cursor-pointer inline-flex items-center gap-2 px-8 py-[clamp(0.5rem,1.2vh,0.85rem)] rounded-full bg-[#00ef89] text-[#10263a] font-black text-base tracking-wider hover:bg-[#2ec195] transition-all duration-300 shadow-lg hover:shadow-[0_6px_24px_rgba(0,239,137,0.35)] active:scale-[0.97]"
                  >
                    Conocer Vigía <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Right: big spinning Vigía badge + CTA */}
                <div className="hidden lg:flex shrink-0 flex-col items-center gap-6 select-none">
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative h-[clamp(14rem,min(50vh,30vw),34rem)] w-[clamp(14rem,min(50vh,30vw),34rem)] pointer-events-none select-none filter drop-shadow-[0_12px_60px_rgba(0,239,137,0.3)]"
                  >
                    <img src={vigiaRuedaTexto} alt="" className="absolute inset-0 w-full h-full animate-[spin_24s_linear_infinite]" />
                    <img src={vigiaRuedaCentro} alt="Vigía" className="absolute inset-0 w-full h-full" />
                  </motion.div>
                  <button
                    onClick={() => { playRetroChime("click"); navigate("/vigia"); }}
                    className="cursor-pointer inline-flex items-center gap-2 px-8 md:px-10 py-[clamp(0.6rem,1.6vh,1.35rem)] rounded-full bg-[#00ef89] text-[#10263a] font-black text-base md:text-lg tracking-wider hover:bg-[#2ec195] transition-all duration-300 shadow-lg hover:shadow-[0_6px_24px_rgba(0,239,137,0.35)] hover:scale-[1.03]"
                  >
                    Conocer Vigía <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}

        {/* ── BATERÍA: navy gradient + emblema y olas ── */}
        {heroMode === "bateria" && (
          <>
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#05123e] via-[#0b2547] to-[#103960] overflow-hidden">
              <div
                className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(circle,rgba(141,180,222,0.6)_1px,transparent_1px)] [background-size:24px_24px]"
                style={{ WebkitMaskImage: "linear-gradient(to bottom, black, transparent 70%)", maskImage: "linear-gradient(to bottom, black, transparent 70%)" }}
              />
              <div className="pointer-events-none absolute -right-32 bottom-0 w-[42rem] h-[42rem] rounded-full bg-[#2b6cb0]/25 blur-3xl" />
              <BateriaWaves />
            </div>

            <motion.div
              key="bateria-layout"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative z-30 flex-1 flex items-center pt-[104px] pb-10"
            >
              <div className="w-full px-6 md:px-14 lg:pl-16 lg:pr-28 2xl:pl-24 2xl:pr-32 flex items-center justify-between gap-10">

                {/* Left: título + descripción + flujo */}
                <div className="min-w-0 max-w-xl md:max-w-2xl">
                  <div className="flex items-center gap-3 mb-[clamp(0.5rem,1.5vh,1rem)]">
                    <BateriaEmblem className="lg:hidden w-16 shrink-0" />
                    <span className="text-xs font-mono font-black tracking-[0.15em] sm:tracking-[0.25em] uppercase text-[#F29A4C]">
                      Producto digital · Res. 2764 de 2022
                    </span>
                  </div>
                  <h1 className="text-[clamp(2.1rem,min(5.4vw,9vh),5.25rem)] font-black tracking-tight text-white leading-[0.96] mb-[clamp(0.6rem,1.8vh,1.25rem)]">
                    Batería de Riesgo <span className="text-[#F29A4C]">Psicosocial</span>
                  </h1>
                  <p className="text-white/90 text-sm sm:text-base md:text-[clamp(1rem,1.5vw,1.3rem)] font-sans font-semibold leading-relaxed max-w-lg mb-[clamp(1rem,2.5vh,2rem)]">
                    Tus trabajadores contestan desde el celular con un QR, sus respuestas viajan cifradas y recibes un informe firmado con resultados claros por área.
                  </p>

                  {/* Flujo de la medición */}
                  <div>
                    <p className="text-xs md:text-[clamp(0.8rem,1.1vw,1rem)] font-mono font-black tracking-[0.2em] text-[#F29A4C] uppercase mb-2.5 md:mb-4">
                      Así funciona
                    </p>
                    <div className="flex items-start gap-2 md:gap-4">
                      {BATERIA_FLOW.map((step, i) => (
                        <React.Fragment key={step.label}>
                          <div className="flex flex-col items-center gap-1.5 shrink-0">
                            <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-[clamp(3.25rem,5.5vw,4.5rem)] md:h-[clamp(3.25rem,5.5vw,4.5rem)] p-2 md:p-3.5 rounded-lg md:rounded-xl border border-[#F29A4C]/40 bg-[#F29A4C]/10 flex items-center justify-center text-[#F29A4C]">
                              {step.icon}
                            </div>
                            <span className="text-xs font-mono font-black uppercase tracking-wide text-white/75">{step.label}</span>
                          </div>
                          {i < BATERIA_FLOW.length - 1 && (
                            <ArrowRight className="md:hidden lg:block w-4 h-4 md:w-6 md:h-6 text-[#F29A4C]/50 shrink-0 mt-2.5 md:mt-[clamp(0.9rem,1.8vw,1.4rem)]" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {renderMobileSlideSelector("mt-6")}

                  {/* Mobile CTA */}
                  <button
                    onClick={() => { playRetroChime("click"); navigate("/bateria"); }}
                    className="lg:hidden mt-5 min-h-12 cursor-pointer inline-flex items-center gap-2 px-8 py-[clamp(0.5rem,1.2vh,0.85rem)] rounded-full bg-[#F29A4C] text-[#05123e] font-black text-base tracking-wider hover:brightness-110 transition-all duration-300 shadow-lg active:scale-[0.97]"
                  >
                    Conocer la Batería <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Right: emblema + CTA */}
                <div className="hidden lg:flex shrink-0 flex-col items-center gap-6 select-none">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-[clamp(14rem,min(30vw,46vh),30rem)] pointer-events-none"
                  >
                    <BateriaEmblem />
                  </motion.div>
                  <button
                    onClick={() => { playRetroChime("click"); navigate("/bateria"); }}
                    className="cursor-pointer inline-flex items-center gap-2 px-8 md:px-10 py-[clamp(0.6rem,1.6vh,1.2rem)] rounded-full bg-[#F29A4C] text-[#05123e] font-black text-base md:text-lg tracking-wider hover:brightness-110 transition-all duration-300 shadow-lg hover:shadow-[0_6px_24px_rgba(242,154,76,0.4)] hover:scale-[1.03]"
                  >
                    Conocer la Batería <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>

              </div>
            </motion.div>
          </>
        )}

        {/* Selector de slides en escritorio: vertical, en la franja derecha reservada por cada slide */}
        <div className="hidden lg:flex absolute z-40 right-6 top-[72px] bottom-0 items-center select-none">
          <div role="group" aria-label="Elegir producto" className="flex flex-col items-center gap-1 bg-white/90 backdrop-blur-md border border-slate-200/70 shadow-md px-1 py-1 rounded-full">
            {HERO_SLIDES.map((sl) => (
              <button
                key={sl.id}
                onClick={() => selectHeroSlide(sl.id)}
                aria-pressed={heroMode === sl.id}
                className={`relative transition-colors duration-300 px-2.5 py-5 rounded-full text-xs font-mono font-black tracking-widest uppercase cursor-pointer overflow-hidden ${
                  heroMode === sl.id ? `${sl.activeClass} shadow-sm` : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {heroMode === sl.id && isHeroCycling && (
                  <span
                    className={`absolute inset-0 ${sl.fillClass} origin-bottom pointer-events-none animate-hero-avance-y`}
                    style={heroFillStyle}
                    onAnimationEnd={nextHeroSlide}
                  />
                )}
                <span className="relative z-10 [writing-mode:vertical-lr] rotate-180">{sl.label}</span>
              </button>
            ))}
            {renderPauseButton()}
          </div>
        </div>

        {/* Indicador de scroll */}
        <button
          onClick={() => jumpToLandingSection("sec-landing-2")}
          className="relative z-30 self-center my-5 flex flex-col items-center cursor-pointer group [@media(max-height:820px)]:hidden"
        >
          <span className="text-xs font-mono text-slate-200 uppercase tracking-[0.25em] leading-none mb-2.5 group-hover:text-white transition-colors duration-300">Baja</span>
          <span className="w-5 h-9 rounded-full border-2 border-slate-300 group-hover:border-white transition-colors flex justify-center pt-1.5" aria-hidden="true">
            <motion.span
              animate={{ y: [0, 8, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="block w-1 h-2 rounded-full bg-[#ff8d2b]"
            />
          </span>
        </button>

      </section>

      {/* 2. STATIC RICH CONTENT PORTAL BENEATH GENERAL KEY VIEWPORT */}
      <Suspense fallback={<div className="min-h-screen w-full" />}>
        <StaticSections playRetroChime={playRetroChime} />
      </Suspense>

      </main>

      <Footer whatsappUrl={WHATSAPP_URL} />

      {/* Floating WhatsApp Action Button for Mobile Devices */}
      <a 
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playRetroChime("click")}
        className="fixed bottom-6 right-6 z-[95] md:hidden flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_24px_rgba(37,211,102,0.5)] active:scale-95 transition-all duration-300 pointer-events-auto border border-white/10 group"
        aria-label="Contactar por WhatsApp"
      >
        {/* Living pulse background ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping -z-10" style={{ animationDuration: "2.5s" }} />
        <MessageCircle className="w-6.5 h-6.5 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)] group-hover:scale-110 transition-transform duration-300" />
      </a>

    </div>
  );
}
