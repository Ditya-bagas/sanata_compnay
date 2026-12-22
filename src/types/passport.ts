export interface SkillMilestone {
  id: string;
  monthIndex: number; // 0 = Jan, 11 = Dec
  dateLabel: string;
  title: string;
  subtitle: string;
  color: string;
  accent: string;
}

export interface ActivityEntry {
  /** Key format: "YYYY-MM-DD" */
  date: string;
  /** Intensity 0-4 */
  level: number;
  apps: string[];
}

export interface WeekdayActivity {
  day: 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';
  score: number; // 0 - 100
}

export interface PassportData {
  name: string;
  greetingInitial: string;
  year: number;
  studioLabel: string;
  passportCode: string;
  portraitDataUrl: string | null;
  activeMonthIndex: number; // 0 - 11
  daysBuilt: number;
  appsBuilt: number;
  promptsSent: number;
  avgStepsPerPrompt: number;
  marathonSteps: number;
  marathonApp: string;
  marathonTurns: number;
  tokensGenerated: string;
  tokensPages: number;
  thinkingTokens: string;
  bestDayName: string;
  bestPeriod: string;
  peakHoursLabel: string;
  peakStartHour: number; // 0-23
  peakEndHour: number;   // 0-23
  longestStreak: number;
  streakDays: [string, string, string];
  weeklyPattern: WeekdayActivity[];
  skills: SkillMilestone[];
  activeDates: Record<string, number>; // "2026-10-14": 3
  unshippedTurns: number;
  projectNotes: string;
}

export const MONTHS = [
  'JAN', 'FEB', 'MAR', 'APR',
  'MAY', 'JUN', 'JUL', 'AUG',
  'SEP', 'OCT', 'NOV', 'DEC',
] as const;

export const FULL_MONTHS = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
] as const;

export const DEFAULT_PASSPORT_DATA: PassportData = {
  name: 'I KADEK DITYA BAGAS PRANATA, MI',
  greetingInitial: 'I',
  year: 2026,
  studioLabel: 'BUILDER STUDIO',
  passportCode: 'IDN-2026-BP08',
  portraitDataUrl: null,
  activeMonthIndex: 9, // October
  daysBuilt: 6,
  appsBuilt: 8,
  promptsSent: 10,
  avgStepsPerPrompt: 48,
  marathonSteps: 476,
  marathonApp: 'MotionCraft',
  marathonTurns: 4,
  tokensGenerated: '255.7K',
  tokensPages: 731,
  thinkingTokens: '86K',
  bestDayName: 'Friday',
  bestPeriod: 'mornings',
  peakHoursLabel: '7AM–12PM',
  peakStartHour: 7,
  peakEndHour: 12,
  longestStreak: 3,
  streakDays: ['THU', 'FRI', 'SAT'],
  weeklyPattern: [
    { day: 'MON', score: 0 },
    { day: 'TUE', score: 12 },
    { day: 'WED', score: 10 },
    { day: 'THU', score: 26 },
    { day: 'FRI', score: 94 },
    { day: 'SAT', score: 30 },
    { day: 'SUN', score: 0 },
  ],
  skills: [
    {
      id: 'skill-1',
      monthIndex: 9,
      dateLabel: '2026-10',
      title: 'Interactive UI',
      subtitle: 'FIRST SHIPPED BUILD',
      color: '#4a5a3a',
      accent: '#f0ca56',
    },
    {
      id: 'skill-2',
      monthIndex: 9,
      dateLabel: '2026-10',
      title: 'Motion Systems',
      subtitle: 'SPRING CHOREOGRAPHY',
      color: '#2e4a52',
      accent: '#e87a78',
    },
  ],
  activeDates: {
    '2026-10-14': 2,
    '2026-10-15': 3,
    '2026-10-16': 4,
    '2026-10-19': 2,
    '2026-10-21': 3,
    '2026-10-23': 4,
  },
  unshippedTurns: 3,
  projectNotes:
    'A kinetic prototyping canvas with tactile keyframe curves, instant timeline scrubbing, and exportable CSS spring tokens.',
};
