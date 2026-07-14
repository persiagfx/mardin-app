export function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-2xl py-3.5 font-bold text-white text-base transition-opacity disabled:opacity-40"
      style={{ background: "var(--color-teal)" }}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="w-full rounded-2xl py-3.5 font-bold text-sm transition-opacity disabled:opacity-40"
      style={{ background: "#eceae5", color: "var(--foreground)" }}
    >
      {children}
    </button>
  );
}

export function StepFooter({
  onNext,
  onPrev,
  nextDisabled,
  showPrev = true,
  nextLabel = "بعدی",
}: {
  onNext: () => void;
  onPrev?: () => void;
  nextDisabled?: boolean;
  showPrev?: boolean;
  nextLabel?: string;
}) {
  return (
    <div className="flex gap-3 pt-2">
      {showPrev && (
        <div className="w-1/3">
          <SecondaryButton onClick={onPrev}>قبلی</SecondaryButton>
        </div>
      )}
      <div className={showPrev ? "flex-1" : "w-full"}>
        <PrimaryButton onClick={onNext} disabled={nextDisabled}>
          {nextLabel}
        </PrimaryButton>
      </div>
    </div>
  );
}
