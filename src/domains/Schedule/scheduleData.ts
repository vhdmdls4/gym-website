import type { ProgramId } from '../Programs/programData'

/** Index matches Date.prototype.getDay(). */
export const DAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
] as const
export type Day = (typeof DAYS)[number]

export const WEEK: Day[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
]

export interface GymClass {
  time: string
  name: string
  program: ProgramId
}

export type ProgramFilter = ProgramId | 'all'

export const schedule: Record<Day, GymClass[]> = {
  Monday: [
    { time: '06:30', name: 'Barbell basics', program: 'strength' },
    { time: '12:15', name: 'Lunch intervals', program: 'conditioning' },
    { time: '18:00', name: 'Squat day', program: 'strength' },
    { time: '19:15', name: 'Hips and back', program: 'mobility' }
  ],
  Tuesday: [
    { time: '06:30', name: 'Sunrise ride', program: 'cycling' },
    { time: '17:30', name: 'Kettlebell circuit', program: 'conditioning' },
    { time: '19:00', name: 'Tempo ride', program: 'cycling' }
  ],
  Wednesday: [
    { time: '06:30', name: 'Press day', program: 'strength' },
    { time: '12:15', name: 'Desk reset', program: 'mobility' },
    { time: '18:00', name: 'Rower intervals', program: 'conditioning' },
    { time: '19:15', name: 'Barbell basics', program: 'strength' }
  ],
  Thursday: [
    { time: '06:30', name: 'Sunrise ride', program: 'cycling' },
    { time: '18:00', name: 'Shoulders and spine', program: 'mobility' },
    { time: '19:00', name: 'Hill ride', program: 'cycling' }
  ],
  Friday: [
    { time: '06:30', name: 'Deadlift day', program: 'strength' },
    { time: '12:15', name: 'Lunch intervals', program: 'conditioning' },
    { time: '18:00', name: 'Sled finisher', program: 'conditioning' }
  ],
  Saturday: [
    { time: '09:00', name: 'Open barbell', program: 'strength' },
    { time: '10:15', name: 'Long ride', program: 'cycling' },
    { time: '11:30', name: 'Team circuit', program: 'conditioning' }
  ],
  Sunday: [{ time: '10:00', name: 'Slow Sunday', program: 'mobility' }]
}

export function getClasses(day: Day, filter: ProgramFilter): GymClass[] {
  return schedule[day].filter(
    ({ program }) => filter === 'all' || program === filter
  )
}

export function getDayName(date: Date): Day {
  return DAYS[date.getDay()] ?? 'Monday'
}
