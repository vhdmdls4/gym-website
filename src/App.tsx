import { useState } from 'react'
import { Faq } from './domains/Faq/Faq'
import { Hero } from './domains/Hero/Hero'
import { JoinUs } from './domains/JoinUs/JoinUs'
import { PlateCalculator } from './domains/PlateCalculator/PlateCalculator'
import { Plans } from './domains/Plans/Plans'
import type { PlanSelection } from './domains/Plans/planData'
import { Programs } from './domains/Programs/Programs'
import { Schedule } from './domains/Schedule/Schedule'
import { WhyUs } from './domains/WhyUs/WhyUs'
import { AppFooter } from './layout/AppFooter'
import { AppHeader } from './layout/AppHeader'

export function App() {
  // Shared so that choosing a plan card preselects it in the join form.
  const [selection, setSelection] = useState<PlanSelection>({
    plan: 'plus',
    billing: 'monthly'
  })

  return (
    <div id="top">
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-white px-5 py-3 font-bold focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AppHeader />
      <main id="main">
        <Hero />
        <WhyUs />
        <Programs />
        <Schedule />
        <PlateCalculator />
        <Plans selection={selection} onSelectionChange={setSelection} />
        <Faq />
        <JoinUs selection={selection} onSelectionChange={setSelection} />
      </main>
      <AppFooter />
    </div>
  )
}
