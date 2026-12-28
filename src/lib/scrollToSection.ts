const HEADER_HEIGHT = 72;
const MAX_WAIT_MS = 8000;

/**
 * Lleva a una sección y, si todavía no ha cargado (llegan en archivos aparte), la espera.
 * Usa offsetTop y no getBoundingClientRect porque las secciones entran con una animación
 * de desplazamiento que falsearía la posición. Devuelve una función para cancelar.
 */
export function scrollToSection(id: string, behavior: ScrollBehavior = "smooth", onArrive?: () => void) {
  const deadline = performance.now() + MAX_WAIT_MS;
  let frame = 0;

  const seek = () => {
    let el = document.getElementById(id);
    if (!el) {
      if (performance.now() < deadline) frame = requestAnimationFrame(seek);
      return;
    }
    let top = -HEADER_HEIGHT;
    while (el) {
      top += el.offsetTop;
      el = el.offsetParent as HTMLElement | null;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "instant" : behavior });
    onArrive?.();
  };

  frame = requestAnimationFrame(seek);
  return () => cancelAnimationFrame(frame);
}
