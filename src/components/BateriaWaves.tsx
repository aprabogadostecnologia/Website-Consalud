import { BATERIA_ACCENT } from "../data/bateria";

/** Olas del borde inferior de los fondos azules, las mismas de Vigía en el naranja de Batería. */
export default function BateriaWaves() {
  const waves = [
    { cls: "animate-wave-back", opacity: 0.14, d: "M0,140 C240,190 480,70 720,110 C960,150 1200,60 1440,120 C1680,190 1920,70 2160,110 C2400,150 2640,60 2880,120 L2880,200 L0,200 Z" },
    { cls: "animate-wave-mid", opacity: 0.35, d: "M0,165 C260,120 500,190 760,150 C1000,115 1220,180 1440,150 C1700,120 1940,190 2200,150 C2440,115 2660,180 2880,150 L2880,200 L0,200 Z" },
    { cls: "animate-wave-front", opacity: 0.9, d: "M0,185 C300,150 560,200 820,175 C1080,150 1260,195 1440,175 C1740,150 2000,200 2260,175 C2520,150 2700,195 2880,175 L2880,200 L0,200 Z" },
  ];
  return (
    <div className="pointer-events-none absolute bottom-0 left-0 w-full h-24 md:h-36 overflow-hidden" aria-hidden="true">
      {waves.map((w) => (
        <svg key={w.cls} className={`${w.cls} absolute bottom-0 left-0 h-full w-[200%]`} viewBox="0 0 2880 200" preserveAspectRatio="none">
          <path d={w.d} fill={BATERIA_ACCENT} opacity={w.opacity} />
        </svg>
      ))}
    </div>
  );
}
