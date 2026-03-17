"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getInterviewSetup,
  saveInterviewSession,
  getInterviewSession,
} from "../../../lib/interview-storage";
import { generateInterviewQuestion } from "../../../lib/interview-api";
import { InterviewSetup } from "../../../types/interview";
import {
  InterviewMessage,
  InterviewSessionState,
} from "../../../types/interview-session";

function createId() {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export default function SessionPage() {
  const router = useRouter();

  const [setup, setSetup] = useState<InterviewSetup | null>(null);
  const [session, setSession] = useState<InterviewSessionState | null>(null);
  const [answer, setAnswer] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const init = async () => {
      const savedSetup = getInterviewSetup();
      const savedSession = getInterviewSession();

      if (!savedSetup) {
        setLoaded(true);
        return;
      }

      setSetup(savedSetup);

      if (savedSession) {
        setSession(savedSession);
        setLoaded(true);
        return;
      }

      try {
        setIsGenerating(true);

        const result = await generateInterviewQuestion({
          setup: savedSetup,
          messages: [],
          questionNumber: 1,
          totalQuestions: 8,
        });

        const initialMessages: InterviewMessage[] = [
          {
            id: createId(),
            role: "assistant",
            content: result.question,
          },
        ];

        const initialSession: InterviewSessionState = {
          currentQuestionIndex: 0,
          totalQuestions: 8,
          isCompleted: false,
          messages: initialMessages,
        };

        setSession(initialSession);
        saveInterviewSession(initialSession);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "No se pudo iniciar la entrevista."
        );
      } finally {
        setIsGenerating(false);
        setLoaded(true);
      }
    };

    void init();
  }, []);

  const handleSendAnswer = async () => {
    if (!session || !setup || isGenerating) return;

    const trimmedAnswer = answer.trim();
    if (!trimmedAnswer) return;

    setError("");

    const userMessage: InterviewMessage = {
      id: createId(),
      role: "user",
      content: trimmedAnswer,
    };

    const messagesAfterUser = [...session.messages, userMessage];
    const nextQuestionNumber = session.currentQuestionIndex + 2;
    const hasCompletedInterview = nextQuestionNumber > session.totalQuestions;

    const baseSession: InterviewSessionState = {
      ...session,
      currentQuestionIndex: session.currentQuestionIndex + 1,
      isCompleted: hasCompletedInterview,
      messages: messagesAfterUser,
    };

    setSession(baseSession);
    saveInterviewSession(baseSession);
    setAnswer("");

    if (hasCompletedInterview) {
      router.push("/interview/result");
      return;
    }

    try {
      setIsGenerating(true);

      const result = await generateInterviewQuestion({
        setup,
        messages: messagesAfterUser,
        questionNumber: nextQuestionNumber,
        totalQuestions: session.totalQuestions,
      });

      const assistantMessage: InterviewMessage = {
        id: createId(),
        role: "assistant",
        content: result.question,
      };

      const updatedSession: InterviewSessionState = {
        ...baseSession,
        messages: [...messagesAfterUser, assistantMessage],
      };

      setSession(updatedSession);
      saveInterviewSession(updatedSession);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo generar la siguiente pregunta."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  if (!loaded) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-white/5 p-8">
          <h1 className="text-2xl font-bold">Cargando entrevista...</h1>
        </div>
      </main>
    );
  }

  if (!setup || !session) {
    return (
      <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-8">
          <h1 className="text-2xl font-bold">No hay entrevista configurada</h1>
          <p className="mt-3 text-slate-300">
            Primero debes completar la configuración antes de iniciar la simulación.
          </p>

          <Link
            href="/interview/setup"
            className="mt-6 inline-flex rounded-2xl bg-white px-5 py-3 font-medium text-slate-950"
          >
            Ir a configuración
          </Link>
        </div>
      </main>
    );
  }

  const progress = Math.min(
    Math.round((session.currentQuestionIndex / session.totalQuestions) * 100),
    100
  );

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-3xl font-bold">Simulación de entrevista</h1>
              <p className="mt-2 text-slate-300">
                Responde de forma natural y profesional. La entrevista avanza una pregunta cada vez.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-slate-300 md:text-right">
              <p>
                <span className="text-slate-500">Puesto:</span> {setup.jobTitle}
              </p>
              <p>
                <span className="text-slate-500">Nivel:</span> {setup.level}
              </p>
              <p>
                <span className="text-slate-500">Empresa:</span> {setup.companyType}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
              <span>Progreso</span>
              <span>
                Pregunta {Math.min(session.currentQuestionIndex + 1, session.totalQuestions)} de{" "}
                {session.totalQuestions}
              </span>
            </div>

            <div className="h-2 rounded-full bg-white/10">
              <div
                className="h-2 rounded-full bg-white transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-4 md:p-6">
          <div className="space-y-4">
            {session.messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-3xl rounded-3xl px-5 py-4 leading-7 ${
                    message.role === "assistant"
                      ? "bg-slate-900 text-slate-100"
                      : "bg-white text-slate-950"
                  }`}
                >
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide opacity-70">
                    {message.role === "assistant" ? "Entrevistador IA" : "Tú"}
                  </p>
                  <p className="whitespace-pre-line">{message.content}</p>
                </div>
              </div>
            ))}

            {isGenerating ? (
              <div className="flex justify-start">
                <div className="max-w-3xl rounded-3xl bg-slate-900 px-5 py-4 leading-7 text-slate-100">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide opacity-70">
                    Entrevistador IA
                  </p>
                  <p>Escribiendo siguiente pregunta...</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Tu respuesta
            </label>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={6}
              placeholder="Escribe aquí tu respuesta..."
              disabled={isGenerating}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-white/30 disabled:opacity-60"
            />

            {error ? (
              <p className="mt-3 text-sm text-red-400">{error}</p>
            ) : null}

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={handleSendAnswer}
                disabled={isGenerating}
                className="rounded-2xl bg-white px-6 py-3 font-semibold text-slate-950 transition hover:opacity-90 disabled:opacity-60"
              >
                {isGenerating ? "Generando..." : "Enviar respuesta"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}