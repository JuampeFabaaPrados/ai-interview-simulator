import { NextRequest, NextResponse } from "next/server";
import { openai } from "../../../../lib/openai";
import {
  buildEvaluationSystemPrompt,
  buildEvaluationUserPrompt,
} from "../../../../lib/interview-evaluation-prompts";
import { EvaluateInterviewRequest } from "../../../../types/interview-evaluation-api";

const feedbackSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    overallScore: { type: "number" },
    communicationScore: { type: "number" },
    relevanceScore: { type: "number" },
    clarityScore: { type: "number" },
    confidenceScore: { type: "number" },
    summary: { type: "string" },
    strengths: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          detail: { type: "string" },
        },
        required: ["title", "detail"],
      },
    },
    weaknesses: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          detail: { type: "string" },
        },
        required: ["title", "detail"],
      },
    },
    recommendations: {
      type: "array",
      items: { type: "string" },
    },
    answerImprovements: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          question: { type: "string" },
          userAnswer: { type: "string" },
          improvedAnswer: { type: "string" },
          whyItCanBeBetter: { type: "string" },
        },
        required: [
          "question",
          "userAnswer",
          "improvedAnswer",
          "whyItCanBeBetter",
        ],
      },
    },
  },
  required: [
    "overallScore",
    "communicationScore",
    "relevanceScore",
    "clarityScore",
    "confidenceScore",
    "summary",
    "strengths",
    "weaknesses",
    "recommendations",
    "answerImprovements",
  ],
} as const;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as EvaluateInterviewRequest;
    const { setup, session } = body;

    if (!setup || !session) {
      return NextResponse.json(
        { error: "Faltan datos para evaluar la entrevista." },
        { status: 400 }
      );
    }

    const response = await openai.responses.create({
      model: "gpt-5.4",
      input: [
        {
          role: "system",
          content: buildEvaluationSystemPrompt(setup),
        },
        {
          role: "user",
          content: buildEvaluationUserPrompt(setup, session),
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "interview_feedback",
          schema: feedbackSchema,
          strict: true,
        },
      },
    });

    const raw = response.output_text?.trim();

    if (!raw) {
      return NextResponse.json(
        { error: "No se pudo generar el feedback." },
        { status: 500 }
      );
    }

    const feedback = JSON.parse(raw);

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error("Error evaluating interview:", error);

    return NextResponse.json(
      { error: "Error interno al evaluar la entrevista." },
      { status: 500 }
    );
  }
}