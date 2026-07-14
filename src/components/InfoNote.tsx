export function InfoNote({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-4 text-sm leading-7 flex gap-2 items-start"
      style={{ background: "var(--color-peach-soft)", color: "#7a4a3a" }}
    >
      <span className="shrink-0 mt-0.5" aria-hidden>
        ✨
      </span>
      <p>{children}</p>
    </div>
  );
}
