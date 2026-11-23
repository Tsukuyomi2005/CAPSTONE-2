/** Age helpers for pet records (birthdate preferred, approximate age fallback). */

export function computeAgeYearsFromBirthDate(
  birthDateYmd: string,
  asOf: Date = new Date(),
): number {
  const [y, m, d] = birthDateYmd.split('-').map(Number);
  if (!y || !m || !d) return 0;
  const birth = new Date(y, m - 1, d, 12, 0, 0, 0);
  if (Number.isNaN(birth.getTime()) || birth > asOf) return 0;
  const msPerYear = 365.25 * 24 * 60 * 60 * 1000;
  const years = (asOf.getTime() - birth.getTime()) / msPerYear;
  return Math.round(years * 10) / 10;
}

export function formatBirthDateDisplay(birthDateYmd: string): string {
  const d = new Date(`${birthDateYmd}T12:00:00`);
  if (Number.isNaN(d.getTime())) return birthDateYmd;
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatPetAgeLabel(age: number, birthDate?: string): string {
  const ageText = `${age} year${age === 1 ? '' : 's'}`;
  if (birthDate) {
    return `Born ${formatBirthDateDisplay(birthDate)} · ${ageText}`;
  }
  return `~${ageText}`;
}
