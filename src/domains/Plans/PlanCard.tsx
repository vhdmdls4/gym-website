import { Check } from 'lucide-react'
import { PlateDisc } from '@/components/PlateDisc'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { Billing, Plan, PlanId } from './planData'

const plates: Record<PlanId, { weight: number; color: string; ink: string }> = {
  basic: { weight: 10, color: 'var(--color-plate-green)', ink: 'white' },
  plus: { weight: 15, color: 'var(--color-plate-yellow)', ink: '#14161a' },
  premium: { weight: 25, color: 'var(--color-plate-red)', ink: 'white' }
}

interface PlanCardProps {
  plan: Plan
  billing: Billing
  featured?: boolean
  onSelect: () => void
}

export function PlanCard({
  plan,
  billing,
  featured = false,
  onSelect
}: PlanCardProps) {
  return (
    <li
      className={cn(
        'relative flex flex-col overflow-hidden rounded-2xl p-6 lg:p-8',
        featured ? 'bg-rubber text-white' : 'bg-white'
      )}
    >
      <PlateDisc
        {...plates[plan.id]}
        className="absolute -top-10 -right-10 w-40 lg:w-44"
      />
      <h3 className="text-3xl display">{plan.name}</h3>
      <p className="mt-10 flex items-baseline gap-2">
        <span className="text-6xl display tabular-nums">
          ${plan.price[billing]}
        </span>
        <span>per month</span>
      </p>
      <p className={cn('mt-1', featured ? 'text-white/75' : 'text-steel')}>
        {billing === 'yearly'
          ? `$${plan.price.yearly * 12} billed once a year`
          : 'Billed monthly, cancel any time'}
      </p>
      <p className="mt-5 text-lg">{plan.summary}</p>
      <ul className="mt-5 mb-8 space-y-2.5">
        {plan.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-3">
            <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            {highlight}
          </li>
        ))}
      </ul>
      <Button
        asChild
        variant={featured ? 'accent' : 'dark'}
        className="mt-auto w-full"
      >
        <a href="#join" onClick={onSelect}>
          Choose {plan.name}
        </a>
      </Button>
    </li>
  )
}
