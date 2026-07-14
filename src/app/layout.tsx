import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "تست سلامت استخوان و مفاصل | مارون دارو",
  description:
    "در کمتر از ۵ دقیقه وضعیت سلامت استخوان‌ها و مفاصل خود را بررسی کنید و نتیجه‌ای شخصی‌سازی‌شده همراه با پیشنهاد مناسب دریافت کنید.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
