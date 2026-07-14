"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import { Gauge } from "./Gauge";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { profileInfo, getSupplementsForProfile } from "@/lib/quiz-data";
import { ScoringResult } from "@/lib/types";
import { toPersianDigits } from "@/lib/digits";

const legend: { label: string; color: string }[] = [
  { label: "سالم", color: "var(--color-safe)" },
  { label: "مراقبت", color: "var(--color-caution)" },
  { label: "تحت فشار", color: "var(--color-pressure)" },
  { label: "پرریسک", color: "var(--color-risk)" },
];

export function ResultScreen({
  result,
  onRestart,
}: {
  result: ScoringResult;
  onRestart: () => void;
}) {
  const [showInterpretation, setShowInterpretation] = useState(false);
  const info = profileInfo[result.profile];
  const supplements = getSupplementsForProfile(result.profile);
  const diff = result.jointAge - result.realAge;

  const handleShare = async () => {
    const text = `سن مفاصل من ${toPersianDigits(result.jointAge)} سال است (سن واقعی: ${toPersianDigits(
      result.realAge
    )}). تست سلامت استخوان و مفاصل مارون دارو را امتحان کنید.`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch {
        // user cancelled share sheet
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      alert("متن نتیجه کپی شد.");
    }
  };

  return (
    <div className="space-y-6 animate-step">
      <div className="text-center space-y-1">
        <Logo />
        <h1 className="text-2xl font-extrabold pt-3" style={{ color: "var(--color-teal-dark)" }}>
          نتیجه‌ی آزمون شما
        </h1>
        <p className="text-sm" style={{ color: "var(--color-muted)" }}>
          گزارش سلامت مفاصل اختصاصی
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div
          className="rounded-2xl p-4 text-center text-white"
          style={{ background: "var(--color-risk)" }}
        >
          <p className="text-xs font-bold opacity-90">سن مفاصل شما</p>
          <p className="text-3xl font-extrabold mt-1">{toPersianDigits(result.jointAge)}</p>
        </div>
        <div className="rounded-2xl p-4 text-center" style={{ background: "#eceae5" }}>
          <p className="text-xs font-bold" style={{ color: "var(--color-muted)" }}>
            سن واقعی شما
          </p>
          <p className="text-3xl font-extrabold mt-1">{toPersianDigits(result.realAge)}</p>
        </div>
      </div>

      {diff > 0 && (
        <div
          className="rounded-2xl py-3 text-center text-sm font-bold text-white"
          style={{ background: "var(--color-teal)" }}
        >
          مفاصل شما {toPersianDigits(diff)} سال پیرتر از سنتان عمل می‌کند
        </div>
      )}
      {diff <= 0 && (
        <div
          className="rounded-2xl py-3 text-center text-sm font-bold text-white"
          style={{ background: "var(--color-teal)" }}
        >
          مفاصل شما هم‌سن یا جوان‌تر از سن واقعی‌تان عمل می‌کند
        </div>
      )}

      <div
        className="rounded-2xl border p-4 space-y-3"
        style={{ borderColor: "var(--color-border)", background: "white" }}
      >
        <div className="flex justify-center gap-5 flex-wrap">
          {legend.map((l) => (
            <div key={l.label} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
              <span className="text-xs font-bold" style={{ color: "var(--color-muted)" }}>
                {l.label}
              </span>
            </div>
          ))}
        </div>
        <Gauge score={result.total} />
        <div className="text-center">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-bold"
            style={{ background: "#f2f0ec" }}
          >
            {info.riskLabel}
          </span>
        </div>
      </div>

      <div className="text-center space-y-1">
        <p className="text-xs font-bold" style={{ color: "var(--color-muted)" }}>
          وضعیت کلی — گروه {result.profile} (امتیاز {toPersianDigits(info.range)})
        </p>
        <p className="text-sm leading-7">{info.short}</p>
      </div>

      <SecondaryButton onClick={() => setShowInterpretation((v) => !v)}>
        {showInterpretation ? "بستن تفسیر نتیجه" : "مشاهده تفسیر نتیجه"}
      </SecondaryButton>

      {showInterpretation && (
        <div
          className="rounded-2xl p-4 space-y-3 text-white"
          style={{ background: "var(--color-teal)" }}
        >
          <h3 className="font-extrabold text-sm">تفسیر نتیجه</h3>
          {info.long.map((p, i) => (
            <p key={i} className="text-sm leading-7 opacity-95">
              {p}
            </p>
          ))}
        </div>
      )}

      <div className="space-y-3">
        <p className="font-extrabold text-sm text-center">پیشنهاد مکمل ویژه شما</p>
        <div className="grid grid-cols-2 gap-3">
          {supplements.map((s) => (
            <div
              key={s.name}
              className="rounded-2xl border p-3 text-center space-y-2"
              style={{ borderColor: "var(--color-border)", background: "white" }}
            >
              <div
                className="mx-auto w-10 h-14 rounded-md"
                style={{ background: s.color, opacity: 0.85 }}
              />
              <p className="text-xs font-extrabold">{s.name}</p>
              <p className="text-[11px] leading-5" style={{ color: "var(--color-muted)" }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
        <PrimaryButton onClick={() => alert("این بخش صرفاً نمایشی است و به فروشگاه واقعی متصل نیست.")}>
          خرید با تخفیف ویژه
        </PrimaryButton>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-2">
        <button
          onClick={() => window.print()}
          className="rounded-xl py-2.5 text-xs font-bold"
          style={{ background: "#eceae5" }}
        >
          ذخیره نتیجه
        </button>
        <button onClick={onRestart} className="rounded-xl py-2.5 text-xs font-bold" style={{ background: "#eceae5" }}>
          آزمون مجدد
        </button>
        <button onClick={handleShare} className="rounded-xl py-2.5 text-xs font-bold" style={{ background: "#eceae5" }}>
          پیشنهاد به دیگران
        </button>
      </div>
    </div>
  );
}
