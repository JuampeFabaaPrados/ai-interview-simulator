import { NextRequest, NextResponse } from "next/server";
import { openai } from "../../../../lib/openai";
import {
  buildInterviewSystemPrompt,
  buildInterviewUserPrompt,
} from "../../../../lib/interview-prompts";
import { GenerateQuestionRequest } from "../../../../types/interview-api";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as GenerateQuestionRequest;
    const { setup, messages, questionNumber, totalQuestions } = body;

    if (!setup || !questionNumber || !totalQuestions) {
      return NextResponse.json(
        { error: "Faltan datos para generar la pregunta." },
        { status: 400 }
      );
    }

    const response = await openai.responses.create({
      model: "gpt-5.4",
      input: [
        {
          role: "system",
          content: buildInterviewSystemPrompt(setup),
        },
        {
          role: "user",
          content: buildInterviewUserPrompt({
            setup,
            messages,
            questionNumber,
            totalQuestions,
          }),
        },
      ],
    });

    const question = response.output_text?.trim();

    if (!question) {
      return NextResponse.json(
        { error: "No se pudo generar una pregunta válida." },
        { status: 500 }
      );
    }

    return NextResponse.json({ question });
  } catch (error) {
    console.error("Error generating interview question:", error);

    return NextResponse.json(
      { error: "Error interno al generar la pregunta." },
      { status: 500 }
    );
  }
}