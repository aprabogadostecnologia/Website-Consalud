import { useEffect } from "react";
import { SITE_URL } from "../data/pageMeta";

/** Título y descripción propios de cada ruta. */
export function usePageMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    // Solo existe en el HTML publicado (lo agrega vite.config.ts)
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + window.location.pathname);
  }, [title, description]);
}
