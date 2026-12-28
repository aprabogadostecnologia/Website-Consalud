import { Link } from "react-router-dom";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Footer from "../components/Footer";
import { WHATSAPP_URL } from "../data/contact";
import { usePageMeta } from "../hooks/usePageMeta";
// @ts-ignore
import consaludWhiteLogo from "../assets/images/conSaludWhite.webp";

export default function NotFoundPage() {
  usePageMeta({ title: "Página no encontrada | Consalud", description: "La página que buscas no existe o cambió de dirección." });

  return (
    <div className="min-h-screen flex flex-col bg-[#05123e] text-white font-sans">
      <main className="foco-claro flex-1 flex flex-col items-center justify-center text-center px-6 py-24 bg-gradient-to-br from-[#05123e] to-[#103960]">
        <Link to="/" aria-label="Ir al inicio de Consalud">
          <img src={consaludWhiteLogo} alt="" className="w-[200px] h-auto" />
        </Link>
        <h1 className="mt-10 text-[clamp(2rem,5vw,3.5rem)] font-black tracking-tight leading-tight">No encontramos esta página</h1>
        <p className="mt-4 max-w-md text-lg text-white/80 font-semibold">El enlace puede estar mal escrito o la página cambió de dirección.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link to="/" className="inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full font-black text-[#05123e] bg-[#ff8d2b] hover:bg-[#ffa354] transition-colors">
            <ArrowLeft className="w-5 h-5" aria-hidden="true" /> Ir al inicio
          </Link>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full font-bold border border-white/35 hover:bg-white/10 transition-colors">
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Escribir por WhatsApp
          </a>
        </div>
      </main>
      <Footer whatsappUrl={WHATSAPP_URL} />
    </div>
  );
}
