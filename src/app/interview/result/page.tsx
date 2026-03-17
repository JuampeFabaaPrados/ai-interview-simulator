"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  clearInterviewFlow,
  getInterviewFeedback,
  getInterviewSession,
  getInterviewSetup,
  saveInterviewFeedback,
} from "../../../lib/interview-storage";
import { evaluateInterview } from "../../../lib/interview-evaluation-api";
import { InterviewSetup } from "../../../types/interview";
import { InterviewSessionState } from "../../../types/interview-session";
import { InterviewFeedback } from "../../../types/interview-feedback";

type ResultTab = "overview" | "strengths" | "improvements" | "answers";

function ScoreCard({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
      <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6">
      <h2 className="text-lg font-semibold text-white md:text-xl">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function MobileTabs({
  activeTab,
  setActiveTab,
}: {
  activeTab: ResultTab;
  setActiveTab: (tab: ResultTab) => void;
}) {
  const tabs: { key: ResultTab; label: string }[] = [
    { key: "overview", label: "Resumen" },
    { key: "strengths", label: "Fortalezas" },
    { key: "improvements", label: "Mejoras" },
    { key: "answers", label: "Respuestas" },
  ];

  return (
    <div className="grid grid-cols-2 gap-2 md:hidden">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;

        return (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`rounded-2xl px-4 py-3 text-sm font-medium transition ${
              isActive
                ? "bg-white text-slate-950"
                : "border border-white/10 bg-white/5 text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function CollapsibleAnswerItem({
  question,
  userAnswer,
  improvedAnswer,
  whyItCanBeBetter,
  index,
}: {
  question: string;
  userAnswer: string;
  improvedAnswer: string;
  whyItCanBeBetter: string;
  index: number;
}) {
  return (
    <details className="group rounded-2xl border border-white/10 bg-slate-900 p-4">
      <summary className="cursor-pointer list-none">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Respuesta mejorable #{index + 1}
            </p>
            <p className="mt-2 line-clamp-2 font-medium text-white">
              {question}
            </p>
          </div>

          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
            Ver
          </span>
        </div>
      </summary>

      <div className="mt-5 grid gap-4 xl:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Pregunta
          </p>
          <p className="mt-3 leading-7 text-white">{question}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Tu respuesta
          </p>
          <p className="mt-3 whitespace-pre-line leading-7 text-slate-300">
            {userAnswer}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Versión mejorada
          </p>
          <p className="mt-3 whitespace-pre-line leading-7 text-white">
            {improvedAnswer}
          </p>

          <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950 p-4">
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Por qué mejora
            </p>
            <p className="mt-2 leading-7 text-slate-300">
              {whyItCanBeBetter}
            </p>
          </div>
        </div>
      </div>
    </details>
  );
}

export default function ResultPage() {
  const [setup, setSetup] = useState<InterviewSetup | null>(null);
  const [session, setSession] = useState<InterviewSessionState | null>(null);
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<ResultTab>("overview");

  useEffect(() => {
    const savedSetup = getInterviewSetup();
    const savedSession = getInterviewSession();
    const savedFeedback = getInterviewFeedback();

    setSetup(savedSetup);
    setSession(savedSession);
    setFeedback(savedFeedback);
    setLoaded(true);
  }, []);

  useEffect(() => {
    const runEvaluation = async () => {
      if (!loaded || !setup || !session || feedback) return;

      try {
        setIsEvaluating(true);
        setError("");

        const result = await evaluateInterview({
          setup,
          session,
        });

        setFeedback(result.feedback);
        saveInterviewFeedback(result.feedback);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo generar la evaluación."
        );
      } finally {
        setIsEvaluating(false);
      }
    };

    void runEvaluation();
  }, [loaded, setup, session, feedback]);

  const totalUserAnswers = useMemo(() => {
    if (!session) return 0;
    return session.messages.filter((message) => message.role === "user").length;
  }, [session]);

  if (!loaded) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-6 text-white md:px-6 md:py-10">
        <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h1 className="text-2xl font-bold">Cargando resultado...</h1>
        </div>
      </main>
    );
  }

  if (!setup || !session) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-6 text-white md:px-6 md:py-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h1 className="text-2xl font-bold">No hay resultado disponible</h1>
          <p className="mt-3 text-slate-300">
            Primero debes completar una entrevista.
          </p>

          <Link
            href="/interview/setup"
            className="mt-6 inline-flex rounded-2xl bg-white px-5 py-3 font-medium text-slate-950"
          >
            Empezar nueva entrevista
          </Link>
        </div>
      </main>
    );
  }

  const renderOverview = () => {
    if (!feedback) return null;

    return (
      <div className="space-y-4">
        <SectionCard title="Resumen ejecutivo">
          <p className="leading-7 text-slate-200">{feedback.summary}</p>
        </SectionCard>

        <SectionCard title="Recomendaciones concretas">
          <div className="grid gap-3">
            {feedback.recommendations.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="rounded-2xl border border-white/10 bg-slate-900 p-4"
              >
                <p className="leading-7 text-slate-200">{item}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    );
  };

  const renderStrengths = () => {
    if (!feedback) return null;

    return (
      <div className="grid gap-4">
        <SectionCard title="Fortalezas">
          <div className="space-y-4">
            {feedback.strengths.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4"
              >
                <p className="font-semibold text-emerald-200">{item.title}</p>
                <p className="mt-2 leading-7 text-emerald-100/90">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    );
  };

  const renderImprovements = () => {
    if (!feedback) return null;

    return (
      <div className="grid gap-4">
        <SectionCard title="Áreas de mejora">
          <div className="space-y-4">
            {feedback.weaknesses.map((item, index) => (
              <div
                key={`${item.title}-${index}`}
                className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4"
              >
                <p className="font-semibold text-amber-200">{item.title}</p>
                <p className="mt-2 leading-7 text-amber-100/90">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    );
  };

  const renderAnswers = () => {
    if (!feedback) return null;

    return (
      <SectionCard title="Respuestas mejorables">
        <div className="space-y-4">
          {feedback.answerImprovements.map((item, index) => (
            <CollapsibleAnswerItem
              key={`${item.question}-${index}`}
              index={index}
              question={item.question}
              userAnswer={item.userAnswer}
              improvedAnswer={item.improvedAnswer}
              whyItCanBeBetter={item.whyItCanBeBetter}
            />
          ))}
        </div>
      </SectionCard>
    );
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-4 text-white md:px-6 md:py-8">
      <div className="mx-auto max-w-7xl space-y-4 md:space-y-6">
        <section className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 shadow-2xl md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 md:text-sm">
                Resultado de entrevista
              </span>

              <h1 className="mt-3 text-2xl font-bold tracking-tight md:text-4xl">
                Evaluación para {setup.jobTitle}
              </h1>

              <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                Nivel {setup.level} · Empresa {setup.companyType} ·{" "}
                {totalUserAnswers} respuestas analizadas
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-[420px]">
              <ScoreCard
                label="Global"
                value={feedback ? feedback.overallScore : 0}
              />
              <ScoreCard
                label="Comunicación"
                value={feedback ? feedback.communicationScore : 0}
              />
              <ScoreCard
                label="Claridad"
                value={feedback ? feedback.clarityScore : 0}
              />
              <ScoreCard
                label="Confianza"
                value={feedback ? feedback.confidenceScore : 0}
              />
            </div>
          </div>
        </section>

        {isEvaluating && !feedback ? (
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-semibold">Generando evaluación IA...</h2>
            <p className="mt-2 text-slate-300">
              Estamos analizando claridad, relevancia, estructura y calidad general
              de tus respuestas.
            </p>
          </section>
        ) : null}

        {error ? (
          <section className="rounded-3xl border border-red-500/20 bg-red-500/10 p-6">
            <h2 className="text-xl font-semibold text-red-300">
              Error al evaluar
            </h2>
            <p className="mt-2 text-red-200">{error}</p>
          </section>
        ) : null}

        {feedback ? (
          <>
            <MobileTabs activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:gap-6">
              <div className="space-y-4">
                <div className="md:hidden">
                  {activeTab === "overview" && renderOverview()}
                  {activeTab === "strengths" && renderStrengths()}
                  {activeTab === "improvements" && renderImprovements()}
                  {activeTab === "answers" && renderAnswers()}
                </div>

                <div className="hidden space-y-4 md:block">
                  {renderOverview()}
                  {renderAnswers()}
                </div>
              </div>

              <aside className="space-y-4 md:hidden">
                {/* En móvil se usa tabs */}
              </aside>

              <aside className="hidden space-y-4 md:block lg:sticky lg:top-6 lg:self-start">
                <SectionCard title="Fortalezas">
                  <div className="space-y-3">
                    {feedback.strengths.map((item, index) => (
                      <div
                        key={`${item.title}-${index}`}
                        className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4"
                      >
                        <p className="font-semibold text-emerald-200">
                          {item.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-emerald-100/90">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Áreas de mejora">
                  <div className="space-y-3">
                    {feedback.weaknesses.map((item, index) => (
                      <div
                        key={`${item.title}-${index}`}
                        className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4"
                      >
                        <p className="font-semibold text-amber-200">
                          {item.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-amber-100/90">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Detalle rápido">
                  <div className="grid grid-cols-2 gap-3">
                    <ScoreCard
                      label="Relevancia"
                      value={feedback.relevanceScore}
                    />
                    <ScoreCard
                      label="Claridad"
                      value={feedback.clarityScore}
                    />
                  </div>
                </SectionCard>
              </aside>
            </div>
          </>
        ) : null}

        <section className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/interview/setup"
            onClick={() => clearInterviewFlow()}
            className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 font-semibold text-slate-950"
          >
            Hacer otra entrevista
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white"
          >
            Volver al inicio
          </Link>
        </section>
      </div>
    </main>
  );
}