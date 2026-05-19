"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { QUESTIONS, STAGES, TOTAL_QUESTIONS } from "@/lib/questions";

const STORAGE_KEY = "ikigai_answers_v1";

export default function Cuestionario() {
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentValue, setCurrentValue] = useState("");
  const [mounted, setMounted] = useState(false);

  // Cargar respuestas guardadas en localStorage al montar
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.answers) setAnswers(parsed.answers);
        if (typeof parsed.currentIdx === "number" && parsed.currentIdx < TOTAL_QUESTIONS) {
          setCurrentIdx(parsed.currentIdx);
        }
      }
    } catch (e) {
      // ignorar errores de parsing
    }
  }, []);

  // Sincronizar valor del textarea con respuestas guardadas
  useEffect(() => {
    if (!mounted) return;
    const q = QUESTIONS[currentIdx];
    setCurrentValue(answers[q.id] ?? "");
  }, [currentIdx, mounted, answers]);

  if (!mounted) {
    return <div className="min-h-screen bg-paper flex items-center justify-center"><p className="text-muted">Cargando...</p></div>;
  }

  const question = QUESTIONS[currentIdx];
  const stage = question.stage;
  const stageQuestions = QUESTIONS.filter(q => q.stage === stage);
  const stageProgress = stageQuestions.findIndex(q => q.id === question.id) + 1;
  const overallProgress = ((currentIdx + 1) / TOTAL_QUESTIONS) * 100;
  const stageColor = STAGES[stage].color;

  const isLast = currentIdx === TOTAL_QUESTIONS - 1;
  const canProceed = currentValue.trim().length >= 5;

  function handleNext() {
    const newAnswers = { ...answers, [question.id]: currentValue.trim() };
    setAnswers(newAnswers);

    if (isLast) {
      // Guardar todas las respuestas y navegar
      try {
        localStorage.setItem("ikigai_final_answers", JSON.stringify(newAnswers));
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      router.push("/resultado");
    } else {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          answers: newAnswers,
          currentIdx: nextIdx,
        }));
      } catch (e) {}
    }
  }

  function handlePrev() {
    if (currentIdx === 0) return;
    const newAnswers = currentValue.trim().length > 0
      ? { ...answers, [question.id]: currentValue.trim() }
      : answers;
    setAnswers(newAnswers);
    setCurrentIdx(currentIdx - 1);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        answers: newAnswers,
        currentIdx: currentIdx - 1,
      }));
    } catch (e) {}
  }

  function handleRestart() {
    if (confirm("¿Reiniciar el cuestionario? Perderás tus respuestas.")) {
      setAnswers({});
      setCurrentIdx(0);
      setCurrentValue("");
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header con progreso */}
      <header className="border-b border-rule px-6 py-4 sticky top-0 bg-paper z-10">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <Link href="/" className="text-subtle text-xs uppercase tracking-widest hover:text-ink">
              ← Inicio
            </Link>
            <p className="text-subtle text-xs">
              Pregunta {currentIdx + 1} de {TOTAL_QUESTIONS}
            </p>
            <button onClick={handleRestart} className="text-subtle text-xs uppercase tracking-widest hover:text-ink">
              Reiniciar
            </button>
          </div>
          <div className="h-1 bg-rule rounded-full overflow-hidden">
            <div
              className="h-full transition-all duration-500 ease-out"
              style={{ width: `${overallProgress}%`, backgroundColor: stageColor }}
            />
          </div>
        </div>
      </header>

      {/* Cuerpo de pregunta */}
      <section className="flex-1 px-6 py-12">
        <div className="max-w-2xl mx-auto fade-in" key={question.id}>
          {/* Etapa actual */}
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: stageColor }} />
              <p className="text-xs uppercase tracking-widest text-subtle">
                Etapa {stage} · {question.stageName}
              </p>
              <span className="text-xs text-subtle">·</span>
              <p className="text-xs text-subtle">
                {stageProgress}/{stageQuestions.length}
              </p>
            </div>
            <p className="text-sm text-muted italic">
              {question.stageDescription}
            </p>
          </div>

          {/* Pregunta */}
          <h2 className="reflective text-2xl md:text-3xl text-ink leading-relaxed mb-4">
            {question.question}
          </h2>
          {question.hint && (
            <p className="text-sm text-muted italic mb-8 leading-relaxed">
              {question.hint}
            </p>
          )}

          {/* Input */}
          <textarea
            autoFocus
            value={currentValue}
            onChange={(e) => setCurrentValue(e.target.value)}
            placeholder={question.placeholder ?? "Escribe tu respuesta..."}
            rows={6}
            className="w-full bg-paper border-b-2 border-rule focus:border-accent outline-none p-4 reflective text-lg text-ink placeholder:text-subtle placeholder:italic resize-none transition-colors duration-200"
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.metaKey && canProceed) {
                e.preventDefault();
                handleNext();
              }
            }}
          />
          <p className="text-xs text-subtle mt-2 text-right">
            {currentValue.length} caracteres · ⌘+Enter para continuar
          </p>

          {/* Navegación */}
          <div className="flex items-center justify-between mt-10">
            <button
              onClick={handlePrev}
              disabled={currentIdx === 0}
              className="text-muted text-sm hover:text-ink disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← Anterior
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed}
              className="bg-accent text-paper px-8 py-3 rounded-sm text-sm font-medium tracking-wide hover:bg-ink transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {isLast ? "Ver mi ikigai →" : "Siguiente →"}
            </button>
          </div>

          {!canProceed && currentValue.length > 0 && (
            <p className="text-subtle text-xs italic mt-4 text-right">
              Una respuesta un poco más larga te dará un mejor análisis.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
