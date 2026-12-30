import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'
import { Segmented } from '@/components/ui/segmented'
import { Barbell } from './Barbell'
import {
  BARS,
  describeSide,
  loadBar,
  MAX_WEIGHT,
  toLoadableWeight,
  WEIGHT_STEP,
  type Bar
} from './loadBar'

const barOptions = BARS.map((bar) => ({ value: bar, label: `${bar} kg bar` }))

const stepButton =
  'grid size-12 shrink-0 place-items-center rounded-full bg-rubber text-white disabled:cursor-not-allowed disabled:opacity-40'

export function PlateCalculator() {
  const [bar, setBar] = useState<Bar>(20)
  const [weight, setWeight] = useState(100)
  const side = loadBar(weight, bar)

  const changeWeight = (value: number) => {
    setWeight(toLoadableWeight(value, bar))
  }

  const changeBar = (nextBar: Bar) => {
    setBar(nextBar)
    setWeight((current) => toLoadableWeight(current, nextBar))
  }

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-title"
      className="bg-plate-yellow"
    >
      <div className="container-page grid gap-x-16 gap-y-8 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <h2
            id="calculator-title"
            className="text-[clamp(2rem,4.6vw,3.75rem)] display"
          >
            Load the bar
          </h2>
          <p className="mt-4 max-w-prose text-lg">
            Pick a total weight and see which plates go on each side, in the
            order you slide them on.
          </p>

          <Segmented
            legend="Bar weight"
            options={barOptions}
            value={bar}
            onChange={changeBar}
            className="mt-7"
          />

          <div className="mt-6">
            <label htmlFor="target-weight" className="font-semibold">
              Total weight
            </label>
            <p className="text-6xl display tabular-nums sm:text-7xl">
              {weight} kg
            </p>
            <div className="mt-3 flex items-center gap-4">
              <button
                type="button"
                aria-label={`Remove ${WEIGHT_STEP} kg`}
                disabled={weight <= bar}
                onClick={() => {
                  changeWeight(weight - WEIGHT_STEP)
                }}
                className={stepButton}
              >
                <Minus aria-hidden="true" />
              </button>
              <input
                id="target-weight"
                type="range"
                min={bar}
                max={MAX_WEIGHT}
                step={WEIGHT_STEP}
                value={weight}
                aria-valuetext={`${weight} kg`}
                onChange={(event) => {
                  changeWeight(event.target.valueAsNumber)
                }}
                className="h-12 w-full min-w-0 cursor-pointer accent-rubber"
              />
              <button
                type="button"
                aria-label={`Add ${WEIGHT_STEP} kg`}
                disabled={weight >= MAX_WEIGHT}
                onClick={() => {
                  changeWeight(weight + WEIGHT_STEP)
                }}
                className={stepButton}
              >
                <Plus aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <div>
          <Barbell side={side} />
          <p className="mt-4 text-lg">
            <span className="font-bold">Each side: </span>
            <output htmlFor="target-weight">{describeSide(side)}</output>
          </p>
        </div>
      </div>
    </section>
  )
}
