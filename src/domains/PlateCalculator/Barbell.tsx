import type { Plate } from './loadBar'

interface PlateShape {
  width: number
  height: number
  fill: string
  ink: string
}

const shapes: Record<Plate, PlateShape> = {
  25: { width: 54, height: 230, fill: 'var(--color-plate-red)', ink: '#fff' },
  20: { width: 48, height: 230, fill: 'var(--color-plate-blue)', ink: '#fff' },
  15: {
    width: 42,
    height: 230,
    fill: 'var(--color-plate-yellow)',
    ink: '#14161a'
  },
  10: { width: 36, height: 230, fill: 'var(--color-plate-green)', ink: '#fff' },
  5: { width: 28, height: 150, fill: '#fff', ink: '#14161a' },
  2.5: { width: 24, height: 118, fill: 'var(--color-rubber)', ink: '#fff' },
  1.25: { width: 24, height: 96, fill: '#c9cdd2', ink: '#14161a' }
}

const SLEEVE_START = 118
const GAP = 3
const MIDDLE = 125

/** One side of a loaded bar. Decorative: the same load is described in text. */
export function Barbell({ side }: { side: Plate[] }) {
  const plates = side.map((plate, index) => ({
    plate,
    ...shapes[plate],
    x: side
      .slice(0, index)
      .reduce((x, previous) => x + shapes[previous].width + GAP, SLEEVE_START)
  }))

  return (
    <svg viewBox="0 0 460 250" aria-hidden="true" className="w-full">
      <rect y={MIDDLE - 6} width="104" height="12" fill="#5a606b" />
      <rect
        x="118"
        y={MIDDLE - 12}
        width="338"
        height="24"
        rx="4"
        fill="#fff"
        stroke="#14161a"
        strokeWidth="3"
      />
      <rect
        x="98"
        y={MIDDLE - 24}
        width="18"
        height="48"
        rx="4"
        fill="#14161a"
      />
      {plates.map(({ plate, x, width, height, fill, ink }, index) => (
        <g key={index}>
          <rect
            x={x}
            y={MIDDLE - height / 2}
            width={width}
            height={height}
            rx="9"
            fill={fill}
            stroke="#14161a"
            strokeWidth="3"
          />
          <text
            x={x + width / 2}
            y={MIDDLE}
            fill={ink}
            fontSize={plate < 5 ? 15 : 21}
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
            transform={`rotate(-90 ${x + width / 2} ${MIDDLE})`}
          >
            {plate}
          </text>
        </g>
      ))}
    </svg>
  )
}
