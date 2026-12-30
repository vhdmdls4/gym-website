import { useId } from 'react'

interface PlateDiscProps {
  weight: number
  /** Face colour. Any CSS colour, usually a `--color-plate-*` token. */
  color: string
  ink?: string
  className?: string
}

/** Decorative bumper plate with its weight and the gym name cast on the ring. */
export function PlateDisc({
  weight,
  color,
  ink = 'white',
  className
}: PlateDiscProps) {
  const ringId = useId()

  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={className}>
      <defs>
        <path
          id={ringId}
          d="M200 200m-138 0a138 138 0 1 1 276 0a138 138 0 1 1-276 0"
        />
      </defs>
      <circle cx="200" cy="200" r="198" fill={color} />
      <circle
        cx="200"
        cy="200"
        r="184"
        fill="none"
        stroke={ink}
        strokeOpacity=".35"
        strokeWidth="3"
      />
      <circle cx="200" cy="200" r="112" fill="black" fillOpacity=".16" />
      <g
        fill={ink}
        fontWeight="800"
        fontSize="38"
        style={{ fontStretch: '122%' }}
      >
        <text textLength="400" lengthAdjust="spacing">
          <textPath href={`#${ringId}`} startOffset="1%">
            STRONG FITNESS
          </textPath>
        </text>
        <text>
          <textPath href={`#${ringId}`} startOffset="68%">
            {weight} KG
          </textPath>
        </text>
      </g>
      <circle cx="200" cy="200" r="48" fill="#c9cdd2" />
      <circle cx="200" cy="200" r="26" fill="#14161a" />
    </svg>
  )
}
