import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Schedule } from './Schedule'
import { getClasses, getDayName } from './scheduleData'

describe('schedule data', () => {
  it('filters the classes of a day by program', () => {
    expect(getClasses('Monday', 'all')).toHaveLength(4)
    expect(getClasses('Monday', 'mobility').map(({ name }) => name)).toEqual([
      'Hips and back'
    ])
    expect(getClasses('Sunday', 'strength')).toEqual([])
  })

  it('names the day of a date', () => {
    expect(getDayName(new Date(2026, 0, 4))).toBe('Sunday')
    expect(getDayName(new Date(2026, 0, 5))).toBe('Monday')
  })
})

describe('Schedule', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 0, 6, 12) })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('opens on the current day', () => {
    render(<Schedule />)

    expect(screen.getByRole('tab', { selected: true })).toHaveAccessibleName(
      /Tuesday/
    )
    expect(screen.getByText('Kettlebell circuit')).toBeInTheDocument()
  })

  it('changes day and keeps the program filter', async () => {
    const user = userEvent.setup()
    render(<Schedule />)

    await user.click(screen.getByRole('radio', { name: 'Strength' }))
    expect(
      screen.getByText(/no strength classes on tuesday/i)
    ).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: /Friday/ }))
    expect(screen.getByText('Deadlift day')).toBeInTheDocument()
    expect(screen.queryByText('Sled finisher')).not.toBeInTheDocument()
  })
})
