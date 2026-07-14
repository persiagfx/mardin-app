"use client";

const SEGMENTS = [
  { color: "var(--color-safe)", from: 0, to: 25 },
  { color: "var(--color-caution)", from: 25, to: 50 },
  { color: "var(--color-pressure)", from: 50, to: 75 },
  { color: "var(--color-risk)", from: 75, to: 100 },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 180) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function arcPath(cx: number, cy: number, r: number, startPct: number, endPct: number) {
  const startAngle = (startPct / 100) * 180;
  const endAngle = (endPct / 100) * 180;
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

export function Gauge({ score }: { score: number }) {
  const cx = 150;
  const cy = 150;
  const r = 110;
  const needleAngle = (Math.min(Math.max(score, 0), 100) / 100) * 180 - 180;
  const needleRad = (needleAngle * Math.PI) / 180;
  const needleLen = 85;
  const needleX = cx + needleLen * Math.cos(needleRad);
  const needleY = cy + needleLen * Math.sin(needleRad);

  return (
    <svg viewBox="0 0 300 170" className="w-full max-w-xs mx-auto">
      {SEGMENTS.map((seg) => (
        <path
          key={seg.color}
          d={arcPath(cx, cy, r, seg.from, seg.to)}
          stroke={seg.color}
          strokeWidth={22}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      <line
        x1={cx}
        y1={cy}
        x2={needleX}
        y2={needleY}
        stroke="#2b2b2b"
        strokeWidth={5}
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r={9} fill="white" stroke="#2b2b2b" strokeWidth={3} />
    </svg>
  );
}
