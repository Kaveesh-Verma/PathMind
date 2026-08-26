/**
 * AI Tutor — client-safe constants and DTO types shared by the route UI,
 * server functions and server-side implementation. No runtime server code
 * lives here.
 */

export const TUTOR_MESSAGE_MAX = 2000;
export const AI_HISTORY_LIMIT = 12;
export const DUPLICATE_WINDOW_MS = 90_000;

export type TutorMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

export type TutorConversationSummary = {
  id: string;
  created_at: string;
  last_message_at: string | null;
  preview: string | null;
};

export type TutorSkillStatus = { name: string; status: string };

export type TutorLearnerContext = {
  displayName: string | null;
  goalText: string | null;
  goalName: string | null;
  domainLabel: string;
  nextStep: { name: string; why: string } | null;
  inProgress: TutorSkillStatus[];
  strong: string[];
  unstarted: string[];
  fading: string[];
  hiddenGaps: string[];
  activeBridges: string[];
  upcoming: { name: string; minutes: number; isGap: boolean }[];
  dailyMinutes: number | null;
  daysLeft: number | null;
  learningStyle: string | null;
  hasAnyAssessment: boolean;
  promptSummary: string;
  interview?: InterviewLearnerSignals;
};

export const INTERVIEW_VERIFIED_MIN_OBSERVATIONS = 2;

export type InterviewLearnerSignals = {
  targetRole: string | null;
  weakestVerified: string[];
  hiddenGaps: string[];
  recommendedFocus: string | null;
  promptSummary: string;
};
