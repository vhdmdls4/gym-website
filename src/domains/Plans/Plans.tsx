import { ChevronDown } from 'lucide-react'
import { Segmented } from '@/components/ui/segmented'
import { PlanCard } from './PlanCard'
import { PlanTable } from './PlanTable'
import { plans, type Billing, type PlanSelection } from './planData'

const billingOptions: { value: Billing; label: string }[] = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly, 20% off' }
]

interface PlansProps {
  selection: PlanSelection
  onSelectionChange: (selection: PlanSelection) => void
}

export function Plans({ selection, onSelectionChange }: PlansProps) {
  const { billing } = selection

  return (
    <section id="plans" aria-labelledby="plans-title">
      <div className="container-page py-16 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="plans-title"
            className="text-[clamp(2rem,4.6vw,3.75rem)] display"
          >
            Pick your plate
          </h2>
          <Segmented
            legend="Billing cycle"
            options={billingOptions}
            value={billing}
            onChange={(nextBilling) => {
              onSelectionChange({ ...selection, billing: nextBilling })
            }}
          />
        </div>
        <ul className="mt-8 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              billing={billing}
              featured={plan.id === 'plus'}
              onSelect={() => {
                onSelectionChange({ ...selection, plan: plan.id })
              }}
            />
          ))}
        </ul>
        <details className="group mt-8">
          <summary className="flex min-h-12 list-none items-center gap-2 text-lg font-bold [&::-webkit-details-marker]:hidden">
            Compare every feature
            <ChevronDown
              aria-hidden="true"
              className="transition-transform group-open:rotate-180"
            />
          </summary>
          <PlanTable />
        </details>
      </div>
    </section>
  )
}
