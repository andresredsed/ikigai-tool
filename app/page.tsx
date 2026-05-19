import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl w-full text-center fade-in">
          <p className="text-subtle text-sm tracking-widest uppercase mb-6">生き甲斐</p>
          <h1 className="reflective text-6xl md:text-7xl font-bold text-accent mb-6 leading-tight">
            Ikigai
          </h1>
          <p className="reflective text-xl md:text-2xl text-ink mb-4 leading-relaxed">
            Una herramienta de reflexión para encontrar tu razón de ser.
          </p>
          <p className="text-muted text-base mb-12 max-w-lg mx-auto">
            15 preguntas estructuradas en cuatro etapas. 15 minutos de honestidad.
            Una articulación única de tu propósito al final.
          </p>

          <Link
            href="/cuestionario"
            className="inline-block bg-accent text-paper px-10 py-4 rounded-sm text-base font-medium tracking-wide hover:bg-ink transition-colors duration-200"
          >
            Comenzar el ejercicio
          </Link>

          <p className="text-subtle text-xs mt-8">
            Sin registro · Sin guardar datos · Tus respuestas no salen de tu navegador
          </p>
        </div>
      </section>

      {/* Diagrama explicativo */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <hr className="border-rule mb-12" />
          <p className="reflective text-lg text-ink mb-10 max-w-2xl mx-auto text-center leading-relaxed">
            El ikigai japonés describe aquello por lo que vale la pena levantarse cada mañana.
            En el marco occidental, vive en la intersección de cuatro dimensiones:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <Card title="Lo que amas" subtitle="Pasión" color="#3B82A8">
              Las actividades que te absorben sin que notes el tiempo.
              No hobbies superficiales — lo que te energiza genuinamente.
            </Card>
            <Card title="En lo que eres bueno" subtitle="Talento" color="#5B9270">
              Donde destacas, no donde solo cumples.
              Los talentos que otros notan en ti, incluso cuando tú los ves triviales.
            </Card>
            <Card title="Lo que el mundo necesita" subtitle="Misión" color="#C4843D">
              Los problemas que te importan al punto de querer cambiarlos.
              No causas abstractas — las que ya estás dispuesto a cargar.
            </Card>
            <Card title="Por lo que te pagan" subtitle="Profesión" color="#A85555">
              El espacio donde tu valor se encuentra con el mercado.
              La realidad económica que sostiene el resto.
            </Card>
          </div>

          <p className="reflective text-base text-muted text-center mt-12 italic max-w-xl mx-auto">
            La intersección de las cuatro es tu ikigai. Casi nadie lo encuentra de un solo intento.
            Pero este ejercicio te acerca lo suficiente para empezar a buscarlo con dirección.
          </p>
        </div>
      </section>

      <footer className="border-t border-rule py-8 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-subtle text-xs">
            Herramienta gratuita · Análisis local en tu navegador · Sin captura de datos
          </p>
        </div>
      </footer>
    </main>
  );
}

function Card({ title, subtitle, color, children }: { title: string; subtitle: string; color: string; children: React.ReactNode }) {
  return (
    <div className="bg-paper border border-rule p-6 rounded-sm">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
        <p className="text-xs uppercase tracking-widest text-subtle">{subtitle}</p>
      </div>
      <h3 className="reflective text-xl font-bold text-ink mb-2">{title}</h3>
      <p className="reflective text-sm text-muted leading-relaxed">{children}</p>
    </div>
  );
}
