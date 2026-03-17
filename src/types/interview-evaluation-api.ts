import { InterviewSetup } from "./interview";
import { InterviewSessionState } from "./interview-session";
import { InterviewFeedback } from "./interview-feedback";

export type EvaluateInterviewRequest = {
  setup: InterviewSetup;
  session: InterviewSessionState;
};

export type EvaluateInterviewResponse = {
  feedback: InterviewFeedback;
};