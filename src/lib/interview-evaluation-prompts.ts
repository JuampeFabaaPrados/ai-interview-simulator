import { InterviewSetup } from "../types/interview";
import { InterviewSessionState } from "../types/interview-session";

function formatTranscript(session: InterviewSessionState) {
  return session.messages
    .map((message) => {
      const speaker = message.role === "assistant" ? "ENTREVISTADOR" : "CANDIDATO";
      return `${speaker}: ${message.content}`;
    })
    .join("\n\n");
}

export function buildEvaluationSystemPrompt(setup: InterviewSetup) {
  return `
Eres un evaluador experto en entrevistas laborales y coaching de empleabilidad.

Evalúa una entrevista simulada para este contexto:
- Puesto: ${setup.jobTitle}
- Nivel: ${setup.level}
- Tipo de empresa: ${setup.companyType}
- Idioma: ${setup.language === "es" ? "español" : "english"}
- Descripción de vacante:
${setup.jobDescription || "No proporcionada"}

Criterios de evaluación:
1. Relevancia de las respuestas respecto al puesto
2. Claridad y estructura
3. Nivel profesional mostrado
4. Capacidad de comunicación
5. Seguridad y criterio
6. Calidad global de la entrevista

Reglas obligatorias:
- Sé exigente pero útil.
- No seas genérico.
- Basa la evaluación en lo que realmente dijo el candidato.
- No inventes experiencia que el candidato no haya mencionado.
- Las recomendaciones deben ser concretas y accionables.
- Las mejoras de respuestas deben sonar más profesionales, más claras y más convincentes.
- La puntuación debe ser de 0 a 100.
`;
}

export function buildEvaluationUserPrompt(
  setup: InterviewSetup,
  session: InterviewSessionState
) {
  return `
Analiza esta entrevista completa y devuelve una evaluación estructurada.

Datos del contexto:
- Puesto: ${setup.jobTitle}
- Nivel: ${setup.level}
- Tipo de empresa: ${setup.companyType}

Transcripción:
${formatTranscript(session)}
`;
}