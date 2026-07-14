type Marker = { id: string; x: number; y: number };

const markers: Marker[] = [
  { id: "neck", x: 100, y: 54 },
  { id: "shoulder", x: 80, y: 62 },
  { id: "shoulder", x: 120, y: 62 },
  { id: "back", x: 100, y: 100 },
  { id: "wrist", x: 22, y: 70 },
  { id: "wrist", x: 178, y: 70 },
  { id: "hip", x: 86, y: 146 },
  { id: "hip", x: 114, y: 146 },
  { id: "knee", x: 88, y: 184 },
  { id: "knee", x: 112, y: 184 },
  { id: "ankle", x: 88, y: 218 },
  { id: "ankle", x: 112, y: 218 },
];

export function BodyDiagram({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <svg viewBox="0 0 200 240" className="w-40 mx-auto" aria-hidden>
      <circle cx="100" cy="30" r="18" fill="#d8d4cc" />
      <rect x="78" y="50" width="44" height="90" rx="18" fill="#d8d4cc" />
      <rect x="20" y="58" width="60" height="16" rx="8" fill="#d8d4cc" />
      <rect x="120" y="58" width="60" height="16" rx="8" fill="#d8d4cc" />
      <rect x="80" y="138" width="18" height="82" rx="9" fill="#d8d4cc" />
      <rect x="102" y="138" width="18" height="82" rx="9" fill="#d8d4cc" />

      {markers.map((m, i) => {
        const active = selected.includes(m.id);
        return (
          <circle
            key={`${m.id}-${i}`}
            cx={m.x}
            cy={m.y}
            r={9}
            fill={active ? "var(--color-teal)" : "var(--color-teal-light)"}
            stroke={active ? "white" : "var(--color-teal)"}
            strokeWidth={2}
            className="cursor-pointer"
            onClick={() => onToggle(m.id)}
          />
        );
      })}
    </svg>
  );
}
