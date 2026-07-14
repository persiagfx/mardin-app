export function OptionButton({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-right rounded-2xl px-4 py-3.5 text-sm font-medium border transition-colors flex items-center justify-between gap-3"
      style={
        selected
          ? {
              background: "var(--color-peach-soft)",
              borderColor: "var(--color-peach)",
              color: "#7a4a3a",
            }
          : {
              background: "#f2f0ec",
              borderColor: "transparent",
              color: "var(--foreground)",
            }
      }
    >
      <span>{label}</span>
      <span
        className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center"
        style={{
          borderColor: selected ? "var(--color-teal)" : "#c9c3ba",
          background: selected ? "var(--color-teal)" : "transparent",
        }}
      >
        {selected && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 6L9 17l-5-5"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </button>
  );
}
