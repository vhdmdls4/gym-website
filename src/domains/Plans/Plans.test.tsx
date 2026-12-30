import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { features, plans } from './planData'
import { Plans } from './Plans'
import { PlanTable } from './PlanTable'

describe('plan data', () => {
  it('gives 20% off on yearly billing', () => {
    for (const { price } of plans) {
      expect(price.yearly).toBeCloseTo(price.monthly * 0.8)
    }
  })

  it('never drops a feature on a higher plan', () => {
    for (const { includedIn } of features) {
      if (includedIn.includes('basic')) expect(includedIn).toContain('plus')
      if (includedIn.includes('plus')) expect(includedIn).toContain('premium')
    }
  })
})

describe('Plans', () => {
  it('shows the price of the selected billing cycle', () => {
    const { rerender } = render(
      <Plans
        selection={{ plan: 'plus', billing: 'monthly' }}
        onSelectionChange={vi.fn()}
      />
    )
    expect(screen.getByText('$50')).toBeInTheDocument()

    rerender(
      <Plans
        selection={{ plan: 'plus', billing: 'yearly' }}
        onSelectionChange={vi.fn()}
      />
    )
    expect(screen.getByText('$40')).toBeInTheDocument()
    expect(screen.getByText('$480 billed once a year')).toBeInTheDocument()
  })

  it('reports the chosen billing cycle and plan', async () => {
    const user = userEvent.setup()
    const onSelectionChange = vi.fn()
    render(
      <Plans
        selection={{ plan: 'plus', billing: 'monthly' }}
        onSelectionChange={onSelectionChange}
      />
    )

    await user.click(screen.getByRole('radio', { name: /yearly/i }))
    expect(onSelectionChange).toHaveBeenLastCalledWith({
      plan: 'plus',
      billing: 'yearly'
    })

    await user.click(screen.getByRole('link', { name: 'Choose Basic' }))
    expect(onSelectionChange).toHaveBeenLastCalledWith({
      plan: 'basic',
      billing: 'monthly'
    })
  })
})

describe('PlanTable', () => {
  it('says in text whether each plan includes a feature', () => {
    render(<PlanTable />)
    const row = screen.getByRole('row', { name: /24\/7 gym access/i })

    expect(
      within(row)
        .getAllByRole('cell')
        .map((cell) => cell.textContent)
    ).toEqual(['Not included', 'Not included', 'Included'])
  })
})
