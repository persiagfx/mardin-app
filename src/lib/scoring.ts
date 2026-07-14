import { Answers, ProfileGroup, ScoringResult } from "./types";
import { questions, profileInfo } from "./quiz-data";

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function findScore(questionId: string, value: string | undefined) {
  const q = questions.find((item) => item.id === questionId);
  if (!q || !value || !("options" in q)) return 0;
  return q.options.find((o) => o.value === value)?.score ?? 0;
}

export function calculateBmi(heightCm?: number, weightKg?: number) {
  if (!heightCm || !weightKg) return null;
  const meters = heightCm / 100;
  return weightKg / (meters * meters);
}

function bmiScore(bmi: number | null) {
  if (bmi === null) return 0;
  if (bmi < 18.5) return 3;
  if (bmi < 25) return 0;
  if (bmi < 30) return 4;
  if (bmi < 35) return 7;
  return 10;
}

function q9Score(selected: string[] | undefined) {
  if (!selected || selected.length === 0 || selected.includes("none")) return 0;
  const values: Record<string, number> = {
    neck: 3,
    shoulder: 3,
    wrist: 3,
    hip: 3,
    ankle: 3,
    knee: 2,
    back: 2,
  };
  if (selected.length >= 3) return 7;
  const sum = selected.reduce((acc, v) => acc + (values[v] ?? 0), 0);
  return Math.min(sum, 7);
}

function q13Score(answers: Answers) {
  const calciumHigh = (answers.calciumItems?.length ?? 0) > 0;
  const vitaminDHigh = (answers.vitaminDItems?.length ?? 0) > 0;
  if (calciumHigh && vitaminDHigh) return 0;
  if (calciumHigh !== vitaminDHigh) return 3;
  return 10;
}

function escalate(current: ProfileGroup, min: ProfileGroup): ProfileGroup {
  const order: ProfileGroup[] = ["A", "B", "C", "D"];
  return order[Math.max(order.indexOf(current), order.indexOf(min))];
}

export function scoreQuiz(answers: Answers): ScoringResult {
  const bmi = calculateBmi(answers.height, answers.weight);
  const realAge = answers.age ?? 30;

  const q1 = clamp(Math.round((realAge - 20) / 4), 0, 10);
  const q2 = findScore("q2", answers.q2);
  const q3 = bmiScore(bmi);
  const q4 = findScore("q4", answers.q4);
  const q5 = findScore("q5", answers.q5);
  const q6 = findScore("q6", answers.q6);
  const q7 = findScore("q7", answers.q7);
  const q8 = clamp(answers.q8 ?? 0, 0, 10);
  const q9 = q9Score(answers.q9);
  const q10 = findScore("q10", answers.q10);
  const q11 = findScore("q11", answers.q11);
  const q12 = findScore("q12", answers.q12);
  const q13 = q13Score(answers);
  const q14 = findScore("q14", answers.q14);
  const q15 = findScore("q15", answers.q15);

  const rawTotal = q1 + q2 + q3 + q4 + q5 + q6 + q7 + q8 + q9 + q10 + q11 + q12 + q13 + q14 + q15;
  const total = clamp(rawTotal, 0, 100);

  let jointAge = realAge + total / 5;

  if (q5 > 6) jointAge += 2;
  if (q8 + q9 >= 14) jointAge += 3;
  if (q10 + q12 > 10) jointAge += 2;
  if (jointAge < realAge) jointAge = realAge - 3;

  jointAge = Math.round(jointAge);

  let profile: ProfileGroup = total <= 25 ? "A" : total <= 50 ? "B" : total <= 75 ? "C" : "D";

  if (q8 >= 8) profile = escalate(profile, "C");
  if (q9 >= 7) profile = escalate(profile, "B");
  if (q12 === 10) profile = "D";
  if (q13 >= 7 && realAge > 50) {
    const order: ProfileGroup[] = ["A", "B", "C", "D"];
    profile = order[Math.min(order.indexOf(profile) + 1, order.length - 1)];
  }
  if (q6 === 6 && q3 >= 7) profile = escalate(profile, "B");
  if (profile === "A" && q5 > 0) profile = escalate(profile, "B");

  const info = profileInfo[profile];

  return {
    breakdown: { q1, q2, q3, q4, q5, q6, q7, q8, q9, q10, q11, q12, q13, q14, q15, bmi: bmi ?? 0 },
    rawTotal,
    total,
    realAge,
    jointAge,
    profile,
    gaugeStatus: info.gauge,
    gaugeStatusColor: info.gaugeColor,
  };
}
