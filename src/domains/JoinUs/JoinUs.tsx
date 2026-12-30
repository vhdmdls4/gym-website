import type { PlanSelection } from '../Plans/planData'
import { JoinForm } from './JoinForm'

interface JoinUsProps {
  selection: PlanSelection
  onSelectionChange: (selection: PlanSelection) => void
}

const steps = [
  'Send this form with the plan you want.',
  'Meet a coach for your free fitness assessment.',
  'Start training the same day.'
]

export function JoinUs(props: JoinUsProps) {
  return (
    <section
      id="join"
      aria-labelledby="join-title"
      className="bg-plate-blue text-white"
    >
      <div className="container-page grid gap-x-16 gap-y-10 py-16 lg:grid-cols-2 lg:py-28">
        <div>
          <h2
            id="join-title"
            className="text-[clamp(2.25rem,5.2vw,4.5rem)] display"
          >
            Start this week
          </h2>
          <ol className="mt-8 max-w-md text-lg">
            {steps.map((step) => (
              <li key={step} className="border-t border-white/40 py-4">
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-2xl bg-white p-5 text-rubber sm:p-8">
          <JoinForm {...props} />
        </div>
      </div>
    </section>
  )
}
