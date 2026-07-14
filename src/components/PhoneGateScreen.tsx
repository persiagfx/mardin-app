"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import { PrimaryButton } from "./Buttons";
import { parseDigitsInput } from "@/lib/digits";

function isValidIranianMobile(phone: string) {
  return /^09\d{9}$/.test(phone);
}

export function PhoneGateScreen({ onSubmit }: { onSubmit: (phone: string) => void }) {
  const [phone, setPhone] = useState("");
  const [touched, setTouched] = useState(false);
  const valid = isValidIranianMobile(phone);

  return (
    <div className="space-y-6 animate-step text-center">
      <Logo />
      <div className="space-y-2">
        <h2 className="text-xl font-extrabold leading-8" style={{ color: "var(--color-teal-dark)" }}>
          نتیجه تست شما آماده است!
        </h2>
        <p className="text-sm leading-7" style={{ color: "var(--color-muted)" }}>
          برای دریافت نتیجه تست و برنامه مراقبتی اختصاصی، شماره موبایل خود را وارد کنید.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setTouched(true);
          if (valid) onSubmit(phone);
        }}
        className="space-y-3 text-right"
      >
        <input
          inputMode="numeric"
          dir="ltr"
          placeholder="09xxxxxxxxx"
          value={phone}
          onChange={(e) => setPhone(parseDigitsInput(e.target.value).slice(0, 11))}
          className="w-full text-center rounded-2xl border px-4 py-3.5 outline-none text-lg font-bold tracking-widest"
          style={{ borderColor: touched && !valid ? "var(--color-risk)" : "var(--color-border)" }}
        />
        {touched && !valid && (
          <p className="text-xs font-bold text-center" style={{ color: "var(--color-risk)" }}>
            لطفاً یک شماره موبایل معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹)
          </p>
        )}
        <PrimaryButton type="submit">مشاهده نتیجه</PrimaryButton>
      </form>

      <p className="text-[11px] leading-5" style={{ color: "var(--color-muted)" }}>
        اطلاعات شما فقط برای ارسال نتیجه و پیشنهاد مراقبتی استفاده می‌شود و نزد مارون دارو محفوظ می‌ماند.
      </p>
    </div>
  );
}
