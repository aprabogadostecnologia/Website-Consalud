import { Brain } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { RISK_LEVELS } from "../data/bateria";

/**
 * ICONO DE LA BATERÍA
 * Cuando esté el diseño definitivo: guardar el archivo en src/assets/images, importarlo aquí
 * y asignarlo a BATERIA_ICON. Conviene SVG o WebP cuadrado, con fondo transparente y legible
 * sobre azul oscuro. Mientras sea null se muestra un ícono provisional.
 *
 *   import icono from "../assets/images/bateria_icono.svg";
 *   const BATERIA_ICON: string | null = icono;
 */
const BATERIA_ICON: string | null = null;

const R = 92;
const GAP = 5; // grados entre tramos
const point = (deg: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return `${(100 + R * Math.cos(rad)).toFixed(2)} ${(100 + R * Math.sin(rad)).toFixed(2)}`;
};

/** Emblema del producto: el ícono dentro de un anillo con los cinco niveles oficiales de riesgo. */
export default function BateriaEmblem({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={`relative aspect-square ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <circle cx="100" cy="100" r="78" fill="#ffffff" fillOpacity="0.07" stroke="#ffffff" strokeOpacity="0.18" />
        {RISK_LEVELS.map((level, i) => (
          <motion.path
            key={level.label}
            d={`M ${point(i * 72 + GAP)} A ${R} ${R} 0 0 1 ${point((i + 1) * 72 - GAP)}`}
            stroke={level.color}
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.25 + i * 0.16, ease: "easeOut", opacity: { duration: 0.01, delay: 0.25 + i * 0.16 } }}
          />
        ))}
      </svg>
      <div className="absolute inset-[22%] grid place-items-center">
        {BATERIA_ICON
          ? <img src={BATERIA_ICON} alt="" className="w-full h-full object-contain" />
          : <Brain className="w-[82%] h-[82%] text-white" strokeWidth={1.25} aria-hidden="true" />}
      </div>
    </div>
  );
}
