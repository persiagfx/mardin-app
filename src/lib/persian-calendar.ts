export function getCurrentPersianYear(): number {
  const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric" }).formatToParts(
    new Date()
  );
  const year = parts.find((p) => p.type === "year")?.value;
  return Number(year);
}

const BIRTH_YEAR_THRESHOLD = 200;

export function resolveAgeInput(value: number): { age: number; birthYear?: number } {
  if (value > BIRTH_YEAR_THRESHOLD) {
    const currentYear = getCurrentPersianYear();
    const age = Math.max(0, currentYear - value);
    return { age, birthYear: value };
  }
  return { age: value };
}
