import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappBateria } from "../data/bateria";

const LAST = [
  { id: "nunca", label: "Nunca" },
  { id: "menos1", label: "Hace menos de 1 año" },
  { id: "entre", label: "Entre 1 y 2 años" },
  { id: "mas2", label: "Hace más de 2 años" },
] as const;
const LEVEL = [
  { id: "alto", label: "Alto o muy alto" },
  { id: "medio", label: "Medio o menor" },
  { id: "nose", label: "No lo sé" },
] as const;
type Last = (typeof LAST)[number]["id"];
type Level = (typeof LEVEL)[number]["id"];

const COLOR = { due: "#C62828", check: "#B9560A", ok: "#2E7D32" };

// Resolución 2764 de 2022, art. 3: cada año con riesgo alto o muy alto; cada dos años si es medio o menor.
function verdict(last: Last, level: Level | null): { tone: keyof typeof COLOR; title: string; text: string } | null {
  if (last === "nunca") return { tone: "due", title: "Tu empresa está pendiente", text: "La evaluación es obligatoria y todavía no tienes la primera. Te ayudamos a hacerla de principio a fin." };
  if (last === "mas2") return { tone: "due", title: "Ya se venció el plazo", text: "Con cualquier nivel de riesgo, el plazo máximo entre evaluaciones es de dos años." };
  if (!level) return null;
  if (last === "menos1") {
    if (level === "alto") return { tone: "check", title: "Te toca este año", text: "Con riesgo alto o muy alto la evaluación se repite cada año. Prográmala antes de que se cumpla." };
    if (level === "medio") return { tone: "ok", title: "Estás al día", text: "Con riesgo medio o menor la evaluación se repite cada dos años." };
    return { tone: "check", title: "Estás dentro del plazo, revisa el nivel", text: "Si el informe dio riesgo alto o muy alto, te toca al cumplir un año. Si no, a los dos. Te ayudamos a leerlo." };
  }
  if (level === "alto") return { tone: "due", title: "Ya se venció el plazo", text: "Con riesgo alto o muy alto la evaluación se repite cada año." };
  if (level === "medio") return { tone: "check", title: "Tu plazo está por cumplirse", text: "Con riesgo medio o menor tienes dos años desde la última. Es buen momento para programarla." };
  return { tone: "check", title: "Puede que ya esté vencida", text: "Si el último informe dio riesgo alto o muy alto, el plazo era de un año. Te ayudamos a revisarlo." };
}

function Options<T extends string>({ legend, options, value, onChange }: {
  legend: string; options: readonly { id: T; label: string }[]; value: T | null; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="font-black text-[#05123e] text-lg mb-3">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}
            className={`min-h-11 px-5 rounded-full border text-sm font-bold transition-colors cursor-pointer ${
              value === o.id ? "bg-[#103960] border-[#103960] text-white" : "bg-white border-slate-300 text-slate-700 hover:border-[#103960]"
            }`}>
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Dos preguntas para saber si a la empresa ya le toca evaluar, con salida directa a WhatsApp. */
export default function BateriaChecker() {
  const [last, setLast] = useState<Last | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const needsLevel = last === "menos1" || last === "entre";
  const result = last ? verdict(last, needsLevel ? level : null) : null;

  const message = last
    ? `Hola, quiero cotizar la *Batería de Riesgo Psicosocial Digital* de Consalud.\nÚltima evaluación: ${LAST.find((l) => l.id === last)!.label}.` +
      (needsLevel && level ? `\nNivel de riesgo que dio: ${LEVEL.find((l) => l.id === level)!.label}.` : "")
    : "";

  return (
    <div className="rounded-3xl bg-white border border-slate-200 shadow-xl shadow-[#05123e]/10 p-6 md:p-9 flex flex-col gap-7">
      <Options<Last> legend="¿Cuándo fue la última evaluación?" options={LAST} value={last} onChange={(v) => { setLast(v); setLevel(null); }} />
      {needsLevel && <Options<Level> legend="¿Qué nivel de riesgo dio?" options={LEVEL} value={level} onChange={setLevel} />}
      <div aria-live="polite">
        {result ? (
          <div className="border-t border-slate-200 pt-6 flex flex-col items-start gap-4">
            <div>
              <p className="text-2xl md:text-3xl font-black tracking-tight" style={{ color: COLOR[result.tone] }}>{result.title}</p>
              <p className="mt-2 text-slate-600 font-semibold leading-relaxed">{result.text}</p>
            </div>
            <a href={whatsappBateria(message)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-full font-black text-white bg-green-700 hover:bg-green-600 transition-colors">
              <MessageCircle className="w-5 h-5" aria-hidden="true" /> Hablar con un asesor
            </a>
          </div>
        ) : (
          <p className="text-sm text-slate-500 font-semibold">
            {last ? "Falta el nivel de riesgo. Está en las conclusiones de tu último informe." : "Elige una opción y te decimos si ya te toca."}
          </p>
        )}
      </div>
    </div>
  );
}
