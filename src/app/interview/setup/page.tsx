"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveInterviewSetup } from "../../../lib/interview-storage";
import {
  CompanyType,
  InterviewLanguage,
  InterviewLevel,
} from "../../../types/interview";

export default function SetupPage() {
  const router = useRouter();

  const [jobTitle, setJobTitle] = useState("");
  const [level, setLevel] = useState<InterviewLevel>("mid");
  const [companyType, setCompanyType] = useState<CompanyType>("startup");
  const [language, setLanguage] = useState<InterviewLanguage>("es");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");

  const handleStartInterview = () => {
    const trimmedJobTitle = jobTitle.trim();
    const trimmedJobDescription = jobDescription.trim();

    if (!trimmedJobTitle) {
      setError("El puesto es obligatorio.");
      return;
    }

    setError("");

    saveInterviewSetup({
      jobTitle: trimmedJobTitle,
      level,
      companyType,
      language,
      jobDescription: trimmedJobDescription,
    });

    router.push("/interview/session");
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section>
            <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
              Configuración de entrevista
            </span>

            <h1 className="mt-4 text-4xl font-bold tracking-tight">
              Prepara tu simulación
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Completa los datos clave para generar una entrevista realista y adaptada a tu perfil.
            </p>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="grid gap-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Puesto objetivo
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="Ej: Frontend Developer, Product Manager, Data Analyst"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-white/30"
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Nivel
                    </label>
                    <select
                      value={level}
                      onChange={(e) => setLevel(e.target.value as InterviewLevel)}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-white/30"
                    >
                      <option value="junior">Junior</option>
                      <option value="mid">Mid</option>
                      <option value="senior">Senior</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Tipo de empresa
                    </label>
                    <select
                      value={companyType}
                      onChange={(e) => setCompanyType(e.target.value as CompanyType)}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-white/30"
                    >
                      <option value="startup">Startup</option>
                      <option value="pyme">Pyme</option>
                      <option value="enterprise">Enterprise</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Idioma de la entrevista
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as InterviewLanguage)}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-white/30"
                    >
                      <option value="es">Español</option>
                      <option value="en">English</option>
                    </select>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
                    <p className="text-sm font-medium text-slate-200">
                      Formato del MVP
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      Entrevista por texto · 8 preguntas · feedback final estructurado
                    </p>
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Descripción de la vacante <span className="text-slate-500">(opcional)</span>
                  </label>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Pega aquí la oferta o escribe responsabilidades, stack o contexto del puesto"
                    rows={7}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-white/30"
                  />
                </div>

                {error ? <p className="text-sm text-red-400">{error}</p> : null}

                <button
                  type="button"
                  onClick={handleStartInterview}
                  className="rounded-2xl bg-white px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90"
                >
                  Comenzar entrevista
                </button>
              </div>
            </div>
          </section>

          <aside className="lg:pt-14">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-semibold">Qué obtendrás</h2>

              <div className="mt-6 space-y-5 text-sm text-slate-300">
                <div>
                  <p className="font-medium text-white">Entrevista adaptada</p>
                  <p className="mt-1 leading-6">
                    La simulación ajustará tono y dificultad según el puesto, nivel y tipo de empresa.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-white">Preguntas realistas</p>
                  <p className="mt-1 leading-6">
                    La IA te hará preguntas profesionales, una a una, manteniendo contexto en toda la conversación.
                  </p>
                </div>

                <div>
                  <p className="font-medium text-white">Feedback accionable</p>
                  <p className="mt-1 leading-6">
                    Al final recibirás evaluación general, puntos fuertes, áreas de mejora y recomendaciones concretas.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}