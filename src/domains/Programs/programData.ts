export const PROGRAM_IDS = [
  'strength',
  'conditioning',
  'cycling',
  'mobility'
] as const
export type ProgramId = (typeof PROGRAM_IDS)[number]

export interface Program {
  id: ProgramId
  name: string
  description: string
  duration: string
  level: string
}

export const programs: Program[] = [
  {
    id: 'strength',
    name: 'Strength',
    description:
      'Squat, press and pull with a coach checking every set. You leave with the numbers for next week.',
    duration: '60 min',
    level: 'All levels'
  },
  {
    id: 'conditioning',
    name: 'Conditioning',
    description:
      'Short intervals with rowers, kettlebells and sleds. Hard, scaled to you, and over quickly.',
    duration: '45 min',
    level: 'Intermediate'
  },
  {
    id: 'cycling',
    name: 'Cycling',
    description:
      'Indoor rides built around effort zones, so beginners and racers share the same room.',
    duration: '45 min',
    level: 'All levels'
  },
  {
    id: 'mobility',
    name: 'Mobility',
    description:
      'Slow, controlled work for hips, shoulders and back. A good first class if you are returning.',
    duration: '30 min',
    level: 'Beginner'
  }
]
