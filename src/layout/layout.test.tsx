import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AppFooter } from './AppFooter'
import { AppHeader } from './AppHeader'
import { navigation } from './navigation'

describe('AppHeader', () => {
  it('links to every section and to the join form', () => {
    render(<AppHeader />)
    const nav = screen.getByRole('navigation', { name: 'Main' })

    for (const { href, label } of navigation) {
      expect(within(nav).getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href
      )
    }
    expect(screen.getByRole('link', { name: 'Join now' })).toHaveAttribute(
      'href',
      '#join'
    )
  })

  it('opens the mobile menu and closes it when a link is chosen', async () => {
    const user = userEvent.setup()
    render(<AppHeader />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const menu = screen.getByRole('dialog', { name: 'Menu' })
    await user.click(within(menu).getByRole('link', { name: 'Plans' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes the mobile menu with Escape', async () => {
    const user = userEvent.setup()
    render(<AppHeader />)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.keyboard('{Escape}')

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('AppFooter', () => {
  it('says the gym is fictional and links to the source code', () => {
    render(<AppFooter />)

    expect(screen.getByText(/fictional gym/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/vhdmdls4/gym-website'
    )
  })
})
