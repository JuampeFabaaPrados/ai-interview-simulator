import {
  EvaluateInterviewRequest,
  EvaluateInterviewResponse,
} from "../types/interview-evaluation-api";

export async function evaluateInterview(
  payload: EvaluateInterviewRequest
): Promise<EvaluateInterviewResponse> {
  const response = await fetch("/api/interview/evaluate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || "No se pudo evaluar la entrevista.");
  }

  return data as EvaluateInterviewResponse;
}