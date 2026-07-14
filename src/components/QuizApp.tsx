"use client";

import { useState } from "react";
import { Answers } from "@/lib/types";
import { questions, TOTAL_QUESTIONS } from "@/lib/quiz-data";
import { scoreQuiz } from "@/lib/scoring";
import { IntroScreen } from "./IntroScreen";
import { PhoneGateScreen } from "./PhoneGateScreen";
import { ResultScreen } from "./ResultScreen";
import { ProgressHeader } from "./ProgressHeader";
import { QuestionStep, isQuestionAnswered } from "./QuestionStep";
import { StepFooter } from "./Buttons";

type Stage = "intro" | "question" | "phone" | "result";

export function QuizApp() {
  const [stage, setStage] = useState<Stage>("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});

  const currentQuestion = questions[questionIndex];

  const goNext = () => {
    if (questionIndex < TOTAL_QUESTIONS - 1) {
      setQuestionIndex((i) => i + 1);
    } else {
      setStage("phone");
    }
  };

  const goPrev = () => {
    if (questionIndex === 0) {
      setStage("intro");
    } else {
      setQuestionIndex((i) => i - 1);
    }
  };

  const restart = () => {
    setAnswers({});
    setQuestionIndex(0);
    setStage("intro");
  };

  return (
    <div className="w-full max-w-md mx-auto px-5 pb-10 flex-1 flex flex-col">
      {stage === "question" && <ProgressHeader current={questionIndex + 1} total={TOTAL_QUESTIONS} />}

      <div className="flex-1 flex flex-col justify-center py-6">
        {stage === "intro" && <IntroScreen onStart={() => setStage("question")} />}

        {stage === "question" && (
          <div className="flex flex-col gap-6">
            <QuestionStep question={currentQuestion} answers={answers} setAnswers={setAnswers} />
            <StepFooter
              onNext={goNext}
              onPrev={goPrev}
              nextDisabled={!isQuestionAnswered(currentQuestion, answers)}
              nextLabel={questionIndex === TOTAL_QUESTIONS - 1 ? "مشاهده نتیجه" : "بعدی"}
            />
          </div>
        )}

        {stage === "phone" && (
          <PhoneGateScreen onSubmit={() => setStage("result")} />
        )}

        {stage === "result" && (
          <ResultScreen result={scoreQuiz(answers)} onRestart={restart} />
        )}
      </div>
    </div>
  );
}
