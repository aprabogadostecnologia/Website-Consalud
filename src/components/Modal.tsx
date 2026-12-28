import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, video[controls], [tabindex]:not([tabindex="-1"])';

let closing = false;

/**
 * Cierra la ventana abierta. Al abrirse, Modal añade una entrada al historial (para que el botón
 * "atrás" la cierre), así que cerrarla es volver a la entrada anterior. `after` corre ya cerrada.
 */
export function closeModal(after?: () => void) {
  if (closing) return;
  if (!window.history.state?.modal) {
    after?.();
    return;
  }
  closing = true;
  window.addEventListener("popstate", () => {
    closing = false;
    if (after) setTimeout(after, 50);
  }, { once: true });
  window.history.back();
}

interface ModalProps {
  /** Texto que anuncia el lector de pantalla al abrir. */
  label: string;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
}

/** Ventana accesible: Esc, clic en el fondo y "atrás" la cierran; el foco queda dentro y luego vuelve a su origen. */
export default function Modal({ label, onClose, className = "", children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const panel = panelRef.current!;
    panel.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    if (!window.history.state?.modal) {
      window.history.pushState({ ...window.history.state, modal: true }, "");
    }

    const onPop = () => onCloseRef.current();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div
      onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
      className="fixed inset-0 z-[100] flex overflow-y-auto bg-slate-950/85 backdrop-blur-sm p-4 sm:p-6"
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.4 }}
        className={`relative m-auto w-full max-w-4xl rounded-3xl shadow-2xl outline-none ${className}`}
      >
        {children}
      </motion.div>
    </div>,
    document.body
  );
}
