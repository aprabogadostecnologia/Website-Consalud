import { useState } from "react";
import { LockKeyhole, RotateCcw } from "lucide-react";

// Preguntas de EJEMPLO, redactadas para el sitio: no son ítems del instrumento oficial.
const QUESTIONS = [
  "Me alcanza el tiempo para terminar mis tareas",
  "Sé con claridad qué se espera de mí",
  "Puedo desconectarme al salir del trabajo",
];
const OPTIONS = ["Siempre", "Casi siempre", "Algunas veces", "Casi nunca", "Nunca"];

/** Celular de prueba: el visitante contesta igual que lo haría un trabajador. Nada se guarda. */
export default function BateriaPhoneDemo() {
  const [answered, setAnswered] = useState(0);
  const done = answered >= QUESTIONS.length;

  return (
    <div className="w-full max-w-[320px] mx-auto rounded-[2.75rem] bg-[#05123e] p-3 shadow-[0_30px_60px_-20px_rgba(5,18,62,0.55)]">
      <div className="rounded-[2.1rem] bg-white overflow-hidden h-[540px] flex flex-col">
        <div className="bg-[#103960] text-white px-5 pt-6 pb-4">
          <p className="text-sm font-bold">Tu empresa S.A.S.</p>
          <p className="text-xs text-white/75">Batería de Riesgo Psicosocial</p>
        </div>

        <div className="px-5 py-3 border-b border-slate-200">
          <div className="flex justify-between text-xs text-slate-600 mb-1.5">
            <span>Respondidas</span>
            <span className="tabular-nums"><b className="text-slate-900">{answered}</b> de {QUESTIONS.length}</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full rounded-full bg-[#1B446E] transition-[width] duration-300" style={{ width: `${(answered / QUESTIONS.length) * 100}%` }} />
          </div>
        </div>

        <div className="flex-1 px-5 py-5 flex flex-col" aria-live="polite">
          {done ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3">
              <span className="w-16 h-16 rounded-full grid place-items-center bg-[#F29A4C] text-[#05123e]"><LockKeyhole className="w-7 h-7" aria-hidden="true" /></span>
              <p className="text-xl font-black text-[#05123e]">Así de simple</p>
              <p className="text-sm text-slate-600 leading-relaxed">Al enviar, el formulario se borra de la pantalla y nada queda guardado en el celular.</p>
              <button type="button" onClick={() => setAnswered(0)} className="mt-2 inline-flex items-center gap-2 min-h-11 px-4 rounded-full text-sm font-bold text-[#103960] border border-[#103960]/30 hover:bg-[#103960]/5 cursor-pointer">
                <RotateCcw className="w-4 h-4" aria-hidden="true" /> Volver a probar
              </button>
            </div>
          ) : (
            <>
              <p className="text-lg font-bold text-slate-900 leading-snug min-h-[4.5rem]">{QUESTIONS[answered]}</p>
              <div className="mt-3 grid gap-2">
                {OPTIONS.map((o) => (
                  <button key={o} type="button" onClick={() => setAnswered((n) => n + 1)}
                    className="min-h-12 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:border-[#103960] hover:bg-[#103960]/5 active:bg-[#103960] active:text-white transition-colors cursor-pointer">
                    {o}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
