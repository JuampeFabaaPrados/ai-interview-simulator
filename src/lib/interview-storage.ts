import { InterviewSetup } from "../types/interview";
import { InterviewSessionState } from "../types/interview-session";
import { InterviewFeedback } from "../types/interview-feedback";

const INTERVIEW_SETUP_KEY = "interview_setup";
const INTERVIEW_SESSION_KEY = "interview_session";
const INTERVIEW_FEEDBACK_KEY = "interview_feedback";

export function saveInterviewSetup(data: InterviewSetup) {
  if (typeof window === "undefined") return;
  localStorage.setItem(INTERVIEW_SETUP_KEY, JSON.stringify(data));
}

export function getInterviewSetup(): InterviewSetup | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(INTERVIEW_SETUP_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as InterviewSetup;
  } catch {
    return null;
  }
}

export function clearInterviewSetup() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(INTERVIEW_SETUP_KEY);
}

export function saveInterviewSession(data: InterviewSessionState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(INTERVIEW_SESSION_KEY, JSON.stringify(data));
}

export function getInterviewSession(): InterviewSessionState | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(INTERVIEW_SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as InterviewSessionState;
  } catch {
    return null;
  }
}

export function clearInterviewSession() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(INTERVIEW_SESSION_KEY);
}

export function saveInterviewFeedback(data: InterviewFeedback) {
  if (typeof window === "undefined") return;
  localStorage.setItem(INTERVIEW_FEEDBACK_KEY, JSON.stringify(data));
}

export function getInterviewFeedback(): InterviewFeedback | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(INTERVIEW_FEEDBACK_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as InterviewFeedback;
  } catch {
    return null;
  }
}

export function clearInterviewFeedback() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(INTERVIEW_FEEDBACK_KEY);
}

export function clearInterviewFlow() {
  clearInterviewSetup();
  clearInterviewSession();
  clearInterviewFeedback();
}