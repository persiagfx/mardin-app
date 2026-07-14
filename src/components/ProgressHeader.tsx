import { Logo } from "./Logo";

export function ProgressHeader({ current, total }: { current: number; total: number }) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="w-full max-w-md mx-auto pt-6 pb-4">
      <div className="flex items-center justify-between mb-4">
        <Logo />
      </div>
      <div className="h-1.5 w-full rounded-full bg-black/5 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, background: "var(--color-teal)" }}
        />
      </div>
    </div>
  );
}
