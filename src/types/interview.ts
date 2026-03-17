export type InterviewLevel = "junior" | "mid" | "senior";
export type CompanyType = "startup" | "pyme" | "enterprise";
export type InterviewLanguage = "es" | "en";

export type InterviewSetup = {
  jobTitle: string;
  level: InterviewLevel;
  companyType: CompanyType;
  language: InterviewLanguage;
  jobDescription: string;
};