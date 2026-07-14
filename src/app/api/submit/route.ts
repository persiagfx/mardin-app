import { NextResponse } from "next/server";
import { insertSubmission } from "@/lib/db";

function isValidIranianMobile(phone: unknown): phone is string {
  return typeof phone === "string" && /^09\d{9}$/.test(phone);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "بدنه درخواست نامعتبر است." }, { status: 400 });
  }

  const { phone, answers, result } = (body ?? {}) as {
    phone?: unknown;
    answers?: unknown;
    result?: { realAge?: unknown; jointAge?: unknown; total?: unknown; profile?: unknown };
  };

  if (!isValidIranianMobile(phone)) {
    return NextResponse.json({ ok: false, error: "شماره موبایل نامعتبر است." }, { status: 400 });
  }

  const realAge = Number(result?.realAge);
  const jointAge = Number(result?.jointAge);
  const totalScore = Number(result?.total);
  const profile = String(result?.profile ?? "");

  if (!Number.isFinite(realAge) || !Number.isFinite(jointAge) || !Number.isFinite(totalScore)) {
    return NextResponse.json({ ok: false, error: "نتیجه تست نامعتبر است." }, { status: 400 });
  }

  try {
    const id = insertSubmission({ phone, realAge, jointAge, totalScore, profile, answers });
    return NextResponse.json({ ok: true, id: String(id) });
  } catch (error) {
    console.error("Failed to store submission", error);
    return NextResponse.json({ ok: false, error: "ذخیره اطلاعات با خطا مواجه شد." }, { status: 500 });
  }
}
