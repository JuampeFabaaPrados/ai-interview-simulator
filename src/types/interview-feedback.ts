export type InterviewFeedbackItem = {
  title: string;
  detail: string;
};

export type InterviewAnswerImprovement = {
  question: string;
  userAnswer: string;
  improvedAnswer: string;
  whyItCanBeBetter: string;
};

export type InterviewFeedback = {
  overallScore: number;
  communicationScore: number;
  relevanceScore: number;
  clarityScore: number;
  confidenceScore: number;
  summary: string;
  strengths: InterviewFeedbackItem[];
  weaknesses: InterviewFeedbackItem[];
  recommendations: string[];
  answerImprovements: InterviewAnswerImprovement[];
};