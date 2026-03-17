export type MessageRole = "assistant" | "user";

export type InterviewMessage = {
  id: string;
  role: MessageRole;
  content: string;
};

export type InterviewSessionState = {
  currentQuestionIndex: number;
  totalQuestions: number;
  isCompleted: boolean;
  messages: InterviewMessage[];
};