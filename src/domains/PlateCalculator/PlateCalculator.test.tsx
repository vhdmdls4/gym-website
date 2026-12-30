import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import {
  BARS,
  describeSide,
  loadBar,
  MAX_WEIGHT,
  toLoadableWeight,
  WEIGHT_STEP
} from './loadBar'
import { PlateCalculator } from './PlateCalculator'

describe('loadBar', () => {
  it.each([
    [20, 20, []],
    [22.5, 20, [1.25]],
    [100, 20, [25, 15]],
    [100, 15, [25, 15, 2.5]],
    [142.5, 20, [25, 25, 10, 1.25]]
  ] as const)('loads %s kg on a %s kg bar', (target, bar, expected) => {
    expect(loadBar(target, bar)).toEqual(expected)
  })

  it('adds up to the target for every selectable weight', () => {
    for (const bar of BARS) {
      for (let target = bar; target <= MAX_WEIGHT; target += WEIGHT_STEP) {
        const side = loadBar(target, bar).reduce<number>((a, b) => a + b, 0)
        expect(bar + side * 2).toBe(target)
      }
    }
  })
})

describe('toLoadableWeight', () => {
  it('rounds to a loadable step and stays within the limits', () => {
    expect(toLoadableWeight(101, 20)).toBe(100)
    expect(toLoadableWeight(5, 20)).toBe(20)
    expect(toLoadableWeight(999, 20)).toBe(MAX_WEIGHT)
    expect(toLoadableWeight(NaN, 15)).toBe(15)
  })
})

describe('describeSide', () => {
  it('groups equal plates', () => {
    expect(describeSide([25, 25, 5])).toBe('2 × 25 kg, 1 × 5 kg')
    expect(describeSide([])).toMatch(/empty bar/i)
  })
})

describe('PlateCalculator', () => {
  it('updates the plates with the slider and the buttons', async () => {
    const user = userEvent.setup()
    render(<PlateCalculator />)
    const output = screen.getByRole('status')
    expect(output).toHaveTextContent('1 × 25 kg, 1 × 15 kg')

    fireEvent.change(screen.getByRole('slider', { name: 'Total weight' }), {
      target: { value: '60' }
    })
    expect(output).toHaveTextContent('1 × 20 kg')

    await user.click(screen.getByRole('button', { name: 'Add 2.5 kg' }))
    expect(output).toHaveTextContent('1 × 20 kg, 1 × 1.25 kg')

    await user.click(screen.getByRole('button', { name: 'Remove 2.5 kg' }))
    expect(output).toHaveTextContent('1 × 20 kg')
  })

  it('never goes below the weight of the bar', async () => {
    const user = userEvent.setup()
    render(<PlateCalculator />)

    await user.click(screen.getByRole('radio', { name: '15 kg bar' }))
    fireEvent.change(screen.getByRole('slider'), { target: { value: '15' } })
    expect(screen.getByRole('button', { name: 'Remove 2.5 kg' })).toBeDisabled()

    await user.click(screen.getByRole('radio', { name: '20 kg bar' }))
    expect(screen.getByRole('slider')).toHaveValue('20')
    expect(screen.getByRole('status')).toHaveTextContent(/empty bar/i)
  })
})
