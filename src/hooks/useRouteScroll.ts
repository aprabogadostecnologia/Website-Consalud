import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { scrollToSection } from "../lib/scrollToSection";

/**
 * Al cambiar de ruta va al ancla de la URL o, si no hay, al inicio de la página.
 * Con atrás/adelante no interviene: el navegador recupera la posición.
 */
export function useRouteScroll() {
  const { key, hash, pathname } = useLocation();
  const navigationType = useNavigationType();
  const landed = useRef(false); // ya se resolvió la entrada directa por URL
  const lastPath = useRef(pathname);

  useEffect(() => {
    const samePage = landed.current && lastPath.current === pathname;
    const behavior: ScrollBehavior = samePage ? "smooth" : "instant";
    lastPath.current = pathname;

    const id = decodeURIComponent(hash.slice(1));
    if (navigationType === "POP" && (landed.current || !id)) {
      landed.current = true;
      return;
    }
    if (!id) {
      landed.current = true;
      window.scrollTo({ top: 0, behavior });
      return;
    }
    return scrollToSection(id, behavior, () => { landed.current = true; });
  }, [key]);
}
