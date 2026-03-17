import { InterviewSetup } from "./interview";
import { InterviewMessage } from "./interview-session";

export type GenerateQuestionRequest = {
  setup: InterviewSetup;
  messages: InterviewMessage[];
  questionNumber: number;
  totalQuestions: number;
};

export type GenerateQuestionResponse = {
  question: string;
};