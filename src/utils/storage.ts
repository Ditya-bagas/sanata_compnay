import { DEFAULT_PASSPORT_DATA, type PassportData } from '../types/passport';

const STORAGE_KEY = 'builder-passport-2026-v1';

export function loadPassportData(): PassportData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PASSPORT_DATA;
    const parsed = JSON.parse(raw) as Partial<PassportData>;
    return {
      ...DEFAULT_PASSPORT_DATA,
      ...parsed,
      activeDates:
        parsed.activeDates && typeof parsed.activeDates === 'object'
          ? parsed.activeDates
          : DEFAULT_PASSPORT_DATA.activeDates,
      weeklyPattern:
        Array.isArray(parsed.weeklyPattern) && parsed.weeklyPattern.length === 7
          ? parsed.weeklyPattern
          : DEFAULT_PASSPORT_DATA.weeklyPattern,
      skills:
        Array.isArray(parsed.skills) && parsed.skills.length > 0
          ? parsed.skills
          : DEFAULT_PASSPORT_DATA.skills,
      streakDays:
        Array.isArray(parsed.streakDays) && parsed.streakDays.length === 3
          ? (parsed.streakDays as [string, string, string])
          : DEFAULT_PASSPORT_DATA.streakDays,
    };
  } catch {
    return DEFAULT_PASSPORT_DATA;
  }
}

export function savePassportData(data: PassportData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetPassportData(): PassportData {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_PASSPORT_DATA;
}

/** Generate clean 2026 month layout metadata */
export function getYearDaysCount(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function formatDateKey(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function computeSummaryFromDates(activeDates: Record<string, number>) {
  const activeKeys = Object.entries(activeDates)
    .filter(([, level]) => level > 0)
    .map(([key]) => key)
    .sort();
  return {
    daysBuilt: activeKeys.length,
    firstMonthIndex: activeKeys.length > 0 ? Number(activeKeys[0].slice(5, 7)) - 1 : 9,
  };
}
