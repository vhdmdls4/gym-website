export const PLATES = [25, 20, 15, 10, 5, 2.5, 1.25] as const
export type Plate = (typeof PLATES)[number]

export const BARS = [20, 15] as const
export type Bar = (typeof BARS)[number]

export const MAX_WEIGHT = 250
export const WEIGHT_STEP = 2.5

/** Plates for ONE side of the bar, heaviest (closest to the centre) first. */
export function loadBar(target: number, bar: Bar): Plate[] {
  let remaining = (target - bar) / 2
  const side: Plate[] = []

  for (const plate of PLATES) {
    while (remaining >= plate) {
      side.push(plate)
      remaining -= plate
    }
  }

  return side
}

/** Rounds to the nearest weight that can actually be loaded on the bar. */
export function toLoadableWeight(value: number, bar: Bar): number {
  if (!Number.isFinite(value)) return bar
  const rounded = Math.round(value / WEIGHT_STEP) * WEIGHT_STEP
  return Math.min(MAX_WEIGHT, Math.max(bar, rounded))
}

/** "2 × 25 kg, 1 × 5 kg" */
export function describeSide(side: Plate[]): string {
  if (side.length === 0) return 'Empty bar, no plates needed'

  return PLATES.filter((plate) => side.includes(plate))
    .map((plate) => {
      const count = side.filter((item) => item === plate).length
      return `${count} × ${plate} kg`
    })
    .join(', ')
}
