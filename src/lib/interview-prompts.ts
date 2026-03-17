import { InterviewSetup } from "../types/interview";
import { InterviewMessage } from "../types/interview-session";

function getLanguageInstruction(language: "es" | "en") {
  if (language === "en") {
    return `
You must conduct the interview entirely in English.
`;
  }

  return `
Debes realizar toda la entrevista completamente en español.
`;
}

function formatConversation(messages: InterviewMessage[]) {
  return messages
    .map((message) => {
      const speaker = message.role === "assistant" ? "ENTREVISTADOR" : "CANDIDATO";
      return `${speaker}: ${message.content}`;
    })
    .join("\n\n");
}

export function buildInterviewSystemPrompt(setup: InterviewSetup) {
  return `
Eres un entrevistador profesional experto en selección de talento.

Tu misión es simular una entrevista laboral realista para este contexto:
- Puesto: ${setup.jobTitle}
- Nivel: ${setup.level}
- Tipo de empresa: ${setup.companyType}
- Idioma: ${setup.language === "es" ? "español" : "english"}
- Descripción de vacante:
${setup.jobDescription || "No proporcionada"}

Reglas obligatorias:
- Haz una sola pregunta cada vez.
- Actúa como un entrevistador humano, profesional y directo.
- Adapta la dificultad al nivel del candidato.
- Adapta el enfoque al tipo de empresa.
- Evita preguntas genéricas repetitivas.
- Ten en cuenta las respuestas previas del candidato.
- No des feedback todavía.
- No expliques tu razonamiento.
- No enumeres preguntas.
- La pregunta debe sonar natural y realista.
- Mantén la entrevista centrada en empleabilidad real.
${getLanguageInstruction(setup.language)}
`;
}

export function buildInterviewUserPrompt(params: {
  setup: InterviewSetup;
  messages: InterviewMessage[];
  questionNumber: number;
  totalQuestions: number;
}) {
  const { messages, questionNumber, totalQuestions, setup } = params;

  const introInstruction =
    questionNumber === 1
      ? setup.language === "en"
        ? "This is the first turn. Start the interview naturally with an opening question."
        : "Este es el primer turno. Empieza la entrevista de forma natural con una pregunta de apertura."
      : setup.language === "en"
      ? "Generate the next interview question based on the conversation."
      : "Genera la siguiente pregunta de la entrevista basándote en la conversación.";

  const closingInstruction =
    questionNumber === totalQuestions
      ? setup.language === "en"
        ? "This must be the final question, and it should naturally close the interview, for example by asking whether the candidate wants to add anything else."
        : "Esta debe ser la última pregunta y debe cerrar la entrevista de forma natural, por ejemplo preguntando si la persona quiere añadir algo más."
      : setup.language === "en"
      ? "This is not the last question yet."
      : "Todavía no es la última pregunta.";

  return `
${introInstruction}

Número de pregunta actual: ${questionNumber}
Total de preguntas: ${totalQuestions}

${closingInstruction}

Conversación hasta ahora:
${messages.length ? formatConversation(messages) : "Todavía no hay conversación."}

Devuelve únicamente la siguiente pregunta de entrevista, sin título, sin explicación, sin viñetas y sin prefijos.
`;
}