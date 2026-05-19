"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { analyzeIkigai, IkigaiAnalysis } from "@/lib/analyzer";

export default function Resultado() {
  const router = useRouter();
  const [analysis, setAnalysis] = useState<IkigaiAnalysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("ikigai_final_answers");
      if (!stored) {
        router.push("/cuestionario");
        return;
      }
      const answers = JSON.parse(stored);
      // Simulación de análisis con pequeño delay para sensación de procesamiento
      setTimeout(() => {
        const result = analyzeIkigai(answers);
        setAnalysis(result);
        setLoading(false);
      }, 1500);
    } catch (e) {
      router.push("/cuestionario");
    }
  }, [router]);

  function handlePrint() {
    window.print();
  }

  function handleRestart() {
    if (confirm("¿Empezar un nuevo ejercicio? Perderás este resultado.")) {
      try {
        localStorage.removeItem("ikigai_final_answers");
        localStorage.removeItem("ikigai_answers_v1");
      } catch (e) {}
      router.push("/");
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center fade-in">
          <p className="text-subtle text-sm tracking-widest uppercase mb-6">生き甲斐</p>
          <h2 className="reflective text-3xl text-ink mb-6">Sintetizando tu ikigai...</h2>
          <div className="flex justify-center gap-2">
            <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          <p className="text-muted text-sm italic mt-8 max-w-md">
            Analizando patrones, detectando tu arquetipo, cruzando tus respuestas entre dimensiones.
          </p>
        </div>
      </main>
    );
  }

  if (!analysis) return null;

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-rule px-6 py-4 print:hidden">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-subtle text-xs uppercase tracking-widest hover:text-ink">
            ← Inicio
          </Link>
          <div className="flex gap-4">
            <button onClick={handlePrint} className="text-muted text-xs uppercase tracking-widest hover:text-ink">
              Imprimir / Guardar PDF
            </button>
            <button onClick={handleRestart} className="text-muted text-xs uppercase tracking-widest hover:text-ink">
              Nuevo ejercicio
            </button>
          </div>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-6 py-16 fade-in">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <p className="text-subtle text-sm tracking-widest uppercase mb-6">生き甲斐 · tu ikigai</p>
          <p className="reflective text-base text-muted italic mb-12">
            La síntesis de tus 15 respuestas en una sola articulación.
          </p>
        </div>

        {/* Arquetipo */}
        <section className="mb-16 text-center">
          <p className="text-xs uppercase tracking-widest text-subtle mb-3">Tu arquetipo</p>
          <h2 className="reflective text-4xl md:text-5xl font-bold text-accent mb-6">
            {analysis.archetype.name}
          </h2>
          <p className="reflective text-lg text-ink leading-relaxed max-w-xl mx-auto">
            {analysis.archetype.description}
          </p>
        </section>

        <hr className="border-rule my-16" />

        {/* La frase del ikigai */}
        <section className="mb-16">
          <p className="text-xs uppercase tracking-widest text-subtle mb-6 text-center">
            Tu frase de ikigai
          </p>
          <blockquote className="bg-cream border-l-4 border-accent px-8 py-10 my-6">
            <p className="reflective text-2xl md:text-3xl text-ink leading-relaxed italic">
              "{analysis.ikigaiSentence}"
            </p>
          </blockquote>
        </section>

        {/* Articulación completa */}
        <section className="mb-16">
          <h3 className="reflective text-xl font-bold text-accent mb-4">Articulación completa</h3>
          <p className="reflective text-base text-ink leading-relaxed">
            {analysis.fullArticulation}
          </p>
        </section>

        {/* Toggle de detalles */}
        <div className="text-center mb-12 print:hidden">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-accent text-sm uppercase tracking-widest hover:text-ink"
          >
            {showDetails ? "Ocultar análisis detallado ↑" : "Ver análisis detallado ↓"}
          </button>
        </div>

        <div className={showDetails ? "block" : "hidden print:block"}>
          <hr className="border-rule mb-16" />

          {/* Los cuatro círculos */}
          <section className="mb-16">
            <h3 className="reflective text-xl font-bold text-accent mb-8">Tus cuatro círculos</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DimensionCard
                label="Lo que amas"
                color="#3B82A8"
                theme={analysis.dimensions.passion.theme}
                keywords={analysis.dimensions.passion.keywords}
              />
              <DimensionCard
                label="En lo que eres bueno"
                color="#5B9270"
                theme={analysis.dimensions.talent.theme}
                keywords={analysis.dimensions.talent.keywords}
              />
              <DimensionCard
                label="Lo que el mundo necesita"
                color="#C4843D"
                theme={analysis.dimensions.mission.theme}
                keywords={analysis.dimensions.mission.keywords}
              />
              <DimensionCard
                label="Por lo que te pagan"
                color="#A85555"
                theme={analysis.dimensions.market.theme}
                keywords={analysis.dimensions.market.keywords}
              />
            </div>
          </section>

          {/* Insights */}
          {analysis.insights.length > 0 && (
            <section className="mb-16">
              <h3 className="reflective text-xl font-bold text-accent mb-6">Patrones detectados</h3>
              <ul className="space-y-4">
                {analysis.insights.map((insight, i) => (
                  <li key={i} className="reflective text-base text-ink leading-relaxed pl-6 border-l-2 border-rule">
                    {insight}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Tensiones */}
          {analysis.tensions.length > 0 && (
            <section className="mb-16">
              <h3 className="reflective text-xl font-bold text-accent mb-6">Tensiones a navegar</h3>
              <p className="text-sm text-muted italic mb-4">
                Estas no son problemas a resolver. Son tensiones productivas que vale la pena nombrar.
              </p>
              <ul className="space-y-4">
                {analysis.tensions.map((tension, i) => (
                  <li key={i} className="reflective text-base text-ink leading-relaxed pl-6 border-l-2 border-accent">
                    {tension}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Próximos pasos */}
          <section className="mb-16">
            <h3 className="reflective text-xl font-bold text-accent mb-6">Próximos pasos</h3>
            <ol className="space-y-4 reflective text-base text-ink leading-relaxed">
              <li className="pl-6 relative">
                <span className="absolute left-0 text-accent font-bold">1.</span>
                Guarda este resultado (imprime o captura de pantalla). Tu ikigai no se internaliza en una sola lectura.
              </li>
              <li className="pl-6 relative">
                <span className="absolute left-0 text-accent font-bold">2.</span>
                Léelo en una semana con perspectiva. Marca lo que no suena tuyo. Las primeras versiones siempre se ajustan.
              </li>
              <li className="pl-6 relative">
                <span className="absolute left-0 text-accent font-bold">3.</span>
                Identifica una decisión profesional pendiente. Pásala por el filtro de tu frase de ikigai. ¿La acerca o la aleja?
              </li>
              <li className="pl-6 relative">
                <span className="absolute left-0 text-accent font-bold">4.</span>
                Diseña un experimento pequeño y reversible para los próximos 90 días que pruebe una hipótesis de tu ikigai.
              </li>
            </ol>
          </section>
        </div>

        {/* Cierre */}
        <hr className="border-rule my-16" />
        <p className="reflective text-sm text-muted italic text-center">
          El ikigai no se descubre una sola vez. Se mantiene escuchando si la versión actual sigue siendo verdad.
        </p>
      </article>

      <footer className="border-t border-rule py-8 px-6 print:hidden">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-subtle text-xs">
            Herramienta gratuita · Tus respuestas no han salido de tu navegador
          </p>
        </div>
      </footer>
    </main>
  );
}

function DimensionCard({ label, color, theme, keywords }: { label: string; color: string; theme: string; keywords: string[] }) {
  return (
    <div className="bg-paper border border-rule p-6 rounded-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <p className="text-xs uppercase tracking-widest text-subtle">{label}</p>
      </div>
      <p className="reflective text-lg text-ink mb-3 capitalize">{theme}</p>
      {keywords.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {keywords.map((kw, i) => (
            <span key={i} className="text-xs text-muted bg-cream px-2 py-1 rounded">
              {kw}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
