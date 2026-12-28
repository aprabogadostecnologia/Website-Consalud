# Consalud · sitio web

Sitio de [somosconsalud.com](https://somosconsalud.com): servicios de Seguridad y Salud en el Trabajo, Plataforma Vigía SST y Batería de Riesgo Psicosocial.

## Stack

- React 19 + TypeScript, con Vite 6
- Tailwind CSS v4 (plugin `@tailwindcss/vite`)
- `motion` para animaciones y `react-router-dom` 7 para las rutas
- EmailJS para el formulario de contacto
- pnpm como gestor de paquetes

## Comandos

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint     # revisión de tipos
pnpm build    # genera dist/
```

## Variables de entorno

El formulario necesita estas variables. En local van en `.env` (no se sube a git); en producción, en **Settings → Secrets and variables → Actions → Repository secrets**. Si falta alguna, la publicación falla.

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Todo lo que empieza por `VITE_` queda visible en el código publicado: no pongas ahí claves privadas.

## Estructura

```
src/
├── App.tsx        → rutas, barra superior y hero del inicio
├── pages/         → /vigia, /bateria, /privacidad, /terminos y página no encontrada
├── components/    → secciones del inicio, Modal, Footer y piezas de cada producto
├── hooks/         → título y descripción por ruta, scroll entre rutas, favicon
├── lib/           → formulario de contacto y scroll a secciones
└── data/          → textos legales, datos de la Batería y enlace de WhatsApp
```

## Publicación

Cada push a `main` publica en GitHub Pages (`.github/workflows/deploy.yml`). El build genera un HTML por cada ruta de `src/data/pageMeta.ts`, además de `sitemap.xml` y `robots.txt`: **si agregas una página, agrégala ahí**. `public/404.html` atiende el resto de direcciones.

## Colores

| Uso | Hex |
|---|---|
| Azul principal | `#05123e` |
| Naranja de marca | `#ff8d2b` |
| Azul digital | `#0546f2` |
| Verde Vigía | `#00ef89` |

Sobre fondos claros, el texto usa `naranja-texto`, `naranja-titulo` y `vigia-texto` (definidos en `src/index.css`), porque los tonos de marca no alcanzan el contraste mínimo.
