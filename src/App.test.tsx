import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('has one main heading and every section', () => {
    render(<App />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    for (const name of [
      /your week needs less/i,
      /four programs/i,
      /this week’s classes/i,
      /load the bar/i,
      /pick your plate/i,
      /before you join/i,
      /start this week/i
    ]) {
      expect(screen.getByRole('region', { name })).toBeInTheDocument()
    }
  })

  it('has a target on the page for every internal link', () => {
    const { container } = render(<App />)
    const links = container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')

    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      const target = link.getAttribute('href') ?? ''
      expect(container.querySelector(target), target).not.toBeNull()
    }
  })

  it('preselects the chosen plan and billing cycle in the join form', async () => {
    const user = userEvent.setup()
    render(<App />)
    const form = screen.getByRole('form', { name: /join strong fitness/i })
    expect(within(form).getByRole('radio', { name: /plus/i })).toBeChecked()

    await user.click(screen.getByRole('radio', { name: /yearly/i }))
    await user.click(screen.getByRole('link', { name: 'Choose Premium' }))

    const premium = within(form).getByRole('radio', { name: /premium/i })
    expect(premium).toBeChecked()
    expect(premium).toHaveAccessibleName(/\$64\/month/)
  })

  // Colour contrast needs a real browser, so axe skips it here.
  it('has no accessibility violations axe can detect', async () => {
    const { container } = render(<App />)

    const { violations } = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false } }
    })

    expect(violations.map(({ id, nodes }) => [id, nodes[0]?.html])).toEqual([])
  }, 20_000)
})
