const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
const arabicIndicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export function toPersianDigits(input: string | number) {
  return String(input).replace(/[0-9]/g, (d) => persianDigits[Number(d)]);
}

export function toEnglishDigits(input: string) {
  return input.replace(/[۰-۹٠-٩]/g, (d) => {
    const persianIndex = persianDigits.indexOf(d);
    if (persianIndex !== -1) return String(persianIndex);
    const arabicIndex = arabicIndicDigits.indexOf(d);
    if (arabicIndex !== -1) return String(arabicIndex);
    return d;
  });
}

export function parseDigitsInput(raw: string): string {
  return toEnglishDigits(raw).replace(/[^\d]/g, "");
}
