export const PLAN_IDS = ['basic', 'plus', 'premium'] as const
export type PlanId = (typeof PLAN_IDS)[number]
export type Billing = 'monthly' | 'yearly'

export interface PlanSelection {
  plan: PlanId
  billing: Billing
}

export interface Plan {
  id: PlanId
  name: string
  summary: string
  /** Price per month in USD, by billing cycle. */
  price: Record<Billing, number>
  highlights: string[]
}

export const plans: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    summary: 'The full floor, during staffed hours.',
    price: { monthly: 30, yearly: 24 },
    highlights: [
      'All equipment',
      'Free fitness assessment',
      'Locker rooms and showers'
    ]
  },
  {
    id: 'plus',
    name: 'Plus',
    summary: 'For a balanced week of lifting and classes.',
    price: { monthly: 50, yearly: 40 },
    highlights: [
      'Everything in Basic',
      'Group fitness classes',
      'Personal training discounts',
      'Guest passes'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    summary: 'Train at any hour, with extra support.',
    price: { monthly: 80, yearly: 64 },
    highlights: [
      'Everything in Plus',
      '24/7 gym access',
      'Advance class booking',
      'Nutritional guidance'
    ]
  }
]

export interface Feature {
  name: string
  includedIn: PlanId[]
}

const ALL: PlanId[] = ['basic', 'plus', 'premium']
const FROM_PLUS: PlanId[] = ['plus', 'premium']
const PREMIUM_ONLY: PlanId[] = ['premium']

export const features: Feature[] = [
  { name: 'All equipment', includedIn: ALL },
  { name: 'Free fitness assessment', includedIn: ALL },
  { name: 'Locker rooms and showers', includedIn: ALL },
  { name: 'Group fitness classes', includedIn: FROM_PLUS },
  { name: 'Personal training discounts', includedIn: FROM_PLUS },
  { name: 'Guest passes', includedIn: FROM_PLUS },
  { name: 'Complimentary merchandise', includedIn: FROM_PLUS },
  { name: '24/7 gym access', includedIn: PREMIUM_ONLY },
  { name: 'Advance class booking', includedIn: PREMIUM_ONLY },
  { name: 'Nutritional guidance', includedIn: PREMIUM_ONLY },
  { name: 'Towel service', includedIn: PREMIUM_ONLY },
  { name: 'Priority support', includedIn: PREMIUM_ONLY },
  { name: 'Exclusive classes and workshops', includedIn: PREMIUM_ONLY }
]
