export type ProfileGroup = "A" | "B" | "C" | "D";

export type RadioOption = {
  value: string;
  label: string;
  score: number;
};

export type QuestionBase = {
  id: string;
  index: number;
  title: string;
  subtitle?: string;
  note?: string;
};

export type RadioQuestion = QuestionBase & {
  type: "radio";
  options: RadioOption[];
  quickChips?: { label: string; value: string }[];
};

export type AgeQuestion = QuestionBase & {
  type: "age";
};

export type BmiQuestion = QuestionBase & {
  type: "bmi";
};

export type SliderQuestion = QuestionBase & {
  type: "slider";
  min: number;
  max: number;
  minLabel: string;
  maxLabel: string;
};

export type MultiSelectQuestion = QuestionBase & {
  type: "multi";
  options: RadioOption[];
  noneValue: string;
};

export type DualToggleQuestion = QuestionBase & {
  type: "dual-toggle";
  groupALabel: string;
  groupBLabel: string;
  groupAItems: string[];
  groupBItems: string[];
};

export type Question =
  | RadioQuestion
  | AgeQuestion
  | BmiQuestion
  | SliderQuestion
  | MultiSelectQuestion
  | DualToggleQuestion;

export type Answers = {
  age?: number;
  birthYear?: number;
  q2?: string;
  height?: number;
  weight?: number;
  q4?: string;
  q5?: string;
  q6?: string;
  q7?: string;
  q8?: number;
  q9?: string[];
  q10?: string;
  q11?: string;
  q12?: string;
  calciumItems?: string[];
  vitaminDItems?: string[];
  q14?: string;
  q15?: string;
};

export type ScoreBreakdown = {
  q1: number;
  q2: number;
  q3: number;
  q4: number;
  q5: number;
  q6: number;
  q7: number;
  q8: number;
  q9: number;
  q10: number;
  q11: number;
  q12: number;
  q13: number;
  q14: number;
  q15: number;
  bmi: number;
};

export type ScoringResult = {
  breakdown: ScoreBreakdown;
  rawTotal: number;
  total: number;
  realAge: number;
  jointAge: number;
  profile: ProfileGroup;
  gaugeStatus: "سالم" | "مراقبت" | "تحت فشار" | "پرریسک";
  gaugeStatusColor: string;
};
