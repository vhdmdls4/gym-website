import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { Faq } from './Faq'

it('shows one answer at a time', async () => {
  const user = userEvent.setup()
  render(<Faq />)
  const age = screen.getByRole('button', { name: /minimum age/i })
  const booking = screen.getByRole('button', { name: /book classes/i })
  expect(age).toHaveAttribute('aria-expanded', 'false')

  await user.click(age)
  expect(screen.getByText(/from the age of 16/i)).toBeInTheDocument()

  await user.click(booking)
  expect(screen.queryByText(/from the age of 16/i)).not.toBeInTheDocument()
  expect(screen.getByText(/first come, first served/i)).toBeInTheDocument()

  await user.click(booking)
  expect(booking).toHaveAttribute('aria-expanded', 'false')
})
