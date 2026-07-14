import { Logo } from "./Logo";
import { PrimaryButton } from "./Buttons";

const chips = ["کمتر از ۵ دقیقه", "سوالات علمی", "اطلاعات محفوظ", "نتیجه شخصی"];

export function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="space-y-8 animate-step text-center">
      <Logo />
      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold leading-[1.4]" style={{ color: "var(--color-teal-dark)" }}>
          مفاصل شما
          <br />
          چند ساله‌اند؟
        </h1>
        <p className="text-sm leading-7 px-2" style={{ color: "var(--color-muted)" }}>
          آیا استخوان‌ها و مفاصلتان نسبت به سنتان در وضعیت خوبی هستند؟
        </p>
        <p className="text-sm leading-7 px-2" style={{ color: "var(--color-muted)" }}>
          ما در کمتر از ۵ دقیقه وضعیت سلامت استخوان‌ها و مفاصل شما را بررسی می‌کنیم و در پایان، نتیجه‌ای
          شخصی‌سازی‌شده همراه با پیشنهاد مناسب دریافت خواهید کرد.
        </p>
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        {chips.map((chip) => (
          <span
            key={chip}
            className="px-3 py-1.5 rounded-full text-xs font-bold"
            style={{ background: "var(--color-peach-soft)", color: "#7a4a3a" }}
          >
            {chip}
          </span>
        ))}
      </div>
      <PrimaryButton onClick={onStart}>شروع تست رایگان</PrimaryButton>
    </div>
  );
}
