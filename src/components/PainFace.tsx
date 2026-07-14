function getPainState(value: number) {
  if (value <= 2) {
    return {
      bg: "var(--color-safe)",
      label: "بدون درد",
      mouthPath: "M 35 62 Q 50 78 65 62",
      browAngle: 0,
    };
  }
  if (value <= 5) {
    return {
      bg: "var(--color-caution)",
      label: "درد خفیف",
      mouthPath: "M 35 65 Q 50 68 65 65",
      browAngle: 4,
    };
  }
  if (value <= 8) {
    return {
      bg: "var(--color-pressure)",
      label: "درد متوسط",
      mouthPath: "M 35 68 Q 50 54 65 68",
      browAngle: 10,
    };
  }
  return {
    bg: "var(--color-risk)",
    label: "درد شدید",
    mouthPath: "M 32 72 Q 50 50 68 72",
    browAngle: 16,
  };
}

export function PainFace({ value }: { value: number }) {
  const state = getPainState(value);
  return (
    <div
      className="rounded-2xl py-6 flex flex-col items-center gap-2 transition-colors duration-300"
      style={{ background: state.bg }}
    >
      <svg width="110" height="100" viewBox="0 0 100 90" aria-hidden>
        <line
          x1={28}
          y1={30 - state.browAngle / 3}
          x2={40}
          y2={30 + state.browAngle / 4}
          stroke="#1f3b36"
          strokeWidth="4"
          strokeLinecap="round"
          opacity={state.browAngle > 6 ? 1 : 0}
        />
        <line
          x1={72}
          y1={30 - state.browAngle / 3}
          x2={60}
          y2={30 + state.browAngle / 4}
          stroke="#1f3b36"
          strokeWidth="4"
          strokeLinecap="round"
          opacity={state.browAngle > 6 ? 1 : 0}
        />
        <circle cx="34" cy="40" r="6" fill="#1f3b36" />
        <circle cx="66" cy="40" r="6" fill="#1f3b36" />
        <path
          d={state.mouthPath}
          fill="none"
          stroke="#1f3b36"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-extrabold text-sm" style={{ color: "#1f3b36" }}>
        {state.label}
      </span>
    </div>
  );
}
