import {
  GenerateQuestionRequest,
  GenerateQuestionResponse,
} from "../types/interview-api";

export async function generateInterviewQuestion(
  payload: GenerateQuestionRequest
): Promise<GenerateQuestionResponse> {
  const response = await fetch("/api/interview/question", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || "No se pudo generar la pregunta.");
  }

  return data as GenerateQuestionResponse;
}