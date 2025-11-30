export interface UserProfile {
  name: string;
  ageRange: string;
  interests: string;
  strengths: string;
  weaknesses: string;
  values: string; // What matters to them (e.g., freedom, money, helping others)
  dreamWorkEnvironment: string;
}

export interface CareerSuggestion {
  title: string;
  matchScore: number;
  reasoning: string;
}

export interface SkillRadarData {
  category: string;
  value: number; // 0-100
}

export interface AnalysisResult {
  summary: string; // A warm, encouraging summary
  personalityArchetype: string; // e.g., "The Creative Visionary"
  suggestedCareers: CareerSuggestion[];
  skillRadar: SkillRadarData[];
  actionPlan: string[]; // List of actionable steps
  hiddenTalent: string; // A structured "Aha!" moment prediction
}

export interface SavedResult {
  id: string;
  timestamp: string;
  profile: UserProfile;
  result: AnalysisResult;
}

export enum AppStep {
  WELCOME,
  INPUT_DETAILS,
  ANALYZING,
  RESULTS,
  HISTORY
}