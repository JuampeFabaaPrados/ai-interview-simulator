import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-16">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
            MVP · Entrevistas laborales con IA
          </span>

          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Practica entrevistas de trabajo con una IA que actúa como entrevistador real.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Elige el puesto, tu nivel y el tipo de empresa. Haz una simulación por texto y recibe feedback útil al final.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/interview/setup"
              className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 transition hover:opacity-90"
            >
              Empezar simulación
            </Link>

            <a
              href="#como-funciona"
              className="rounded-2xl border border-white/15 px-6 py-3 font-medium text-white transition hover:bg-white/5"
            >
              Cómo funciona
            </a>
          </div>
        </div>

        <div id="como-funciona" className="mt-20 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">1. Configura</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Define el puesto, seniority y tipo de empresa para adaptar la entrevista.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">2. Responde</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              La IA hace preguntas una a una como un entrevistador profesional.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-lg font-semibold">3. Mejora</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Recibe puntuación, fortalezas, debilidades y recomendaciones concretas.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}