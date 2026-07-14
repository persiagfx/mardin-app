"use client";

import { Answers, Question } from "@/lib/types";
import { calculateBmi } from "@/lib/scoring";
import { toPersianDigits, parseDigitsInput } from "@/lib/digits";
import { resolveAgeInput } from "@/lib/persian-calendar";
import { OptionButton } from "./OptionButton";
import { InfoNote } from "./InfoNote";
import { PainFace } from "./PainFace";
import { BodyDiagram } from "./BodyDiagram";

const ageChips = [
  { label: "۱۸-۳۰", value: 25 },
  { label: "۳۱-۴۰", value: 35 },
  { label: "۴۱-۵۵", value: 48 },
  { label: "+۵۶", value: 60 },
];

export function QuestionStep({
  question,
  answers,
  setAnswers,
}: {
  question: Question;
  answers: Answers;
  setAnswers: (updater: (prev: Answers) => Answers) => void;
}) {
  return (
    <div className="space-y-5 animate-step">
      <div>
        <h2 className="text-xl font-extrabold leading-8" style={{ color: "var(--color-teal-dark)" }}>
          {question.title}
        </h2>
        {question.subtitle && (
          <p className="text-sm mt-2 leading-6" style={{ color: "var(--color-muted)" }}>
            {question.subtitle}
          </p>
        )}
      </div>

      {question.type === "age" && (
        <div className="space-y-3">
          <div
            className="flex items-center rounded-2xl overflow-hidden border"
            style={{ borderColor: "var(--color-border)" }}
          >
            <span
              className="px-4 py-3.5 font-bold text-sm shrink-0"
              style={{ background: "var(--color-teal)", color: "white" }}
            >
              سال
            </span>
            <input
              inputMode="numeric"
              placeholder="مثال: ۳۵ یا سال تولد ۱۳۶۵"
              value={
                answers.birthYear !== undefined
                  ? toPersianDigits(answers.birthYear)
                  : answers.age !== undefined
                    ? toPersianDigits(answers.age)
                    : ""
              }
              onChange={(e) => {
                const v = parseDigitsInput(e.target.value);
                setAnswers((prev) => {
                  if (!v) return { ...prev, age: undefined, birthYear: undefined };
                  const { age, birthYear } = resolveAgeInput(Number(v));
                  return { ...prev, age, birthYear };
                });
              }}
              className="flex-1 px-4 py-3.5 text-right bg-white outline-none text-sm"
            />
          </div>
          {answers.birthYear !== undefined && answers.age !== undefined && (
            <div
              className="rounded-2xl px-4 py-3 flex items-center justify-between"
              style={{ background: "var(--color-teal-light)" }}
            >
              <span className="text-sm font-bold" style={{ color: "var(--color-teal-dark)" }}>
                سن شما بر اساس سال تولد
              </span>
              <span className="text-lg font-extrabold" style={{ color: "var(--color-teal-dark)" }}>
                {toPersianDigits(answers.age)} سال
              </span>
            </div>
          )}
          <div className="flex gap-2 flex-wrap">
            {ageChips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() =>
                  setAnswers((prev) => ({ ...prev, age: chip.value, birthYear: undefined }))
                }
                className="px-3 py-1.5 rounded-full text-xs font-bold border"
                style={{
                  background:
                    answers.age === chip.value && answers.birthYear === undefined
                      ? "var(--color-teal)"
                      : "var(--color-teal-light)",
                  color:
                    answers.age === chip.value && answers.birthYear === undefined
                      ? "white"
                      : "var(--color-teal-dark)",
                  borderColor: "transparent",
                }}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {question.type === "radio" && (
        <div className="space-y-2.5">
          {question.options.map((opt) => (
            <OptionButton
              key={opt.value}
              label={opt.label}
              selected={
                (question.id === "q2" && answers.q2 === opt.value) ||
                (question.id === "q4" && answers.q4 === opt.value) ||
                (question.id === "q5" && answers.q5 === opt.value) ||
                (question.id === "q6" && answers.q6 === opt.value) ||
                (question.id === "q7" && answers.q7 === opt.value) ||
                (question.id === "q10" && answers.q10 === opt.value) ||
                (question.id === "q11" && answers.q11 === opt.value) ||
                (question.id === "q12" && answers.q12 === opt.value) ||
                (question.id === "q14" && answers.q14 === opt.value) ||
                (question.id === "q15" && answers.q15 === opt.value)
              }
              onClick={() =>
                setAnswers((prev) => ({ ...prev, [question.id]: opt.value }))
              }
            />
          ))}
        </div>
      )}

      {question.type === "bmi" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div
              className="flex flex-col rounded-2xl border px-4 py-3"
              style={{ borderColor: "var(--color-border)", background: "white" }}
            >
              <label className="text-xs font-bold" style={{ color: "var(--color-muted)" }}>
                قد (cm)
              </label>
              <input
                inputMode="numeric"
                placeholder="مثال: ۱۶۵"
                value={answers.height !== undefined ? toPersianDigits(answers.height) : ""}
                onChange={(e) => {
                  const v = parseDigitsInput(e.target.value);
                  setAnswers((prev) => ({ ...prev, height: v ? Number(v) : undefined }));
                }}
                className="mt-1 outline-none text-base font-bold"
              />
            </div>
            <div
              className="flex flex-col rounded-2xl border px-4 py-3"
              style={{ borderColor: "var(--color-border)", background: "white" }}
            >
              <label className="text-xs font-bold" style={{ color: "var(--color-muted)" }}>
                وزن (kg)
              </label>
              <input
                inputMode="numeric"
                placeholder="مثال: ۶۵"
                value={answers.weight !== undefined ? toPersianDigits(answers.weight) : ""}
                onChange={(e) => {
                  const v = parseDigitsInput(e.target.value);
                  setAnswers((prev) => ({ ...prev, weight: v ? Number(v) : undefined }));
                }}
                className="mt-1 outline-none text-base font-bold"
              />
            </div>
          </div>
          {(() => {
            const bmi = calculateBmi(answers.height, answers.weight);
            if (!bmi) return null;
            return (
              <div
                className="rounded-2xl px-4 py-3 flex items-center justify-between"
                style={{ background: "var(--color-teal-light)" }}
              >
                <span className="text-sm font-bold" style={{ color: "var(--color-teal-dark)" }}>
                  شاخص توده بدنی (BMI) شما
                </span>
                <span className="text-lg font-extrabold" style={{ color: "var(--color-teal-dark)" }}>
                  {toPersianDigits(bmi.toFixed(1))}
                </span>
              </div>
            );
          })()}
        </div>
      )}

      {question.type === "slider" && (
        <div className="space-y-4 pt-2">
          <PainFace value={answers.q8 ?? 0} />
          <input
            type="range"
            min={question.min}
            max={question.max}
            value={answers.q8 ?? 0}
            onChange={(e) => setAnswers((prev) => ({ ...prev, q8: Number(e.target.value) }))}
            className="w-full"
          />
          <div className="flex justify-between text-xs font-bold" style={{ color: "var(--color-muted)" }}>
            <span>{question.minLabel}</span>
            <span>{question.maxLabel}</span>
          </div>
        </div>
      )}

      {question.type === "multi" && (
        <div className="space-y-4">
          <div
            className="rounded-2xl border py-4"
            style={{ borderColor: "var(--color-border)", background: "white" }}
          >
            <BodyDiagram
              selected={answers.q9 ?? []}
              onToggle={(id) =>
                setAnswers((prev) => {
                  const current = prev.q9 ?? [];
                  const withoutNone = current.filter((v) => v !== question.noneValue);
                  const next = withoutNone.includes(id)
                    ? withoutNone.filter((v) => v !== id)
                    : [...withoutNone, id];
                  return { ...prev, q9: next };
                })
              }
            />
          </div>
          <div className="space-y-2.5">
            {question.options.map((opt) => {
              const selected = answers.q9?.includes(opt.value) ?? false;
              return (
                <OptionButton
                  key={opt.value}
                  label={opt.label}
                  selected={selected}
                  onClick={() =>
                    setAnswers((prev) => {
                      const current = prev.q9 ?? [];
                      if (opt.value === question.noneValue) {
                        return { ...prev, q9: [question.noneValue] };
                      }
                      const withoutNone = current.filter((v) => v !== question.noneValue);
                      const next = withoutNone.includes(opt.value)
                        ? withoutNone.filter((v) => v !== opt.value)
                        : [...withoutNone, opt.value];
                      return { ...prev, q9: next };
                    })
                  }
                />
              );
            })}
          </div>
        </div>
      )}

      {question.type === "dual-toggle" && (
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--color-muted)" }}>
              {question.groupALabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {question.groupAItems.map((item) => {
                const selected = answers.calciumItems?.includes(item) ?? false;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => {
                        const current = prev.calciumItems ?? [];
                        const next = current.includes(item)
                          ? current.filter((v) => v !== item)
                          : [...current, item];
                        return { ...prev, calciumItems: next };
                      })
                    }
                    className="px-3.5 py-2 rounded-full text-xs font-bold border"
                    style={{
                      background: selected ? "var(--color-peach-soft)" : "#f2f0ec",
                      borderColor: selected ? "var(--color-peach)" : "transparent",
                      color: selected ? "#7a4a3a" : "var(--foreground)",
                    }}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--color-muted)" }}>
              {question.groupBLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {question.groupBItems.map((item) => {
                const selected = answers.vitaminDItems?.includes(item) ?? false;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => {
                        const current = prev.vitaminDItems ?? [];
                        const next = current.includes(item)
                          ? current.filter((v) => v !== item)
                          : [...current, item];
                        return { ...prev, vitaminDItems: next };
                      })
                    }
                    className="px-3.5 py-2 rounded-full text-xs font-bold border"
                    style={{
                      background: selected ? "var(--color-peach-soft)" : "#f2f0ec",
                      borderColor: selected ? "var(--color-peach)" : "transparent",
                      color: selected ? "#7a4a3a" : "var(--foreground)",
                    }}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {question.note && <InfoNote>{question.note}</InfoNote>}
    </div>
  );
}

export function isQuestionAnswered(question: Question, answers: Answers): boolean {
  switch (question.type) {
    case "age":
      return !!answers.age && answers.age > 0 && answers.age < 120;
    case "radio":
      return !!(answers as Record<string, unknown>)[question.id];
    case "bmi":
      return !!answers.height && !!answers.weight;
    case "slider":
      return answers.q8 !== undefined;
    case "multi":
      return (answers.q9?.length ?? 0) > 0;
    case "dual-toggle":
      return true;
    default:
      return false;
  }
}
