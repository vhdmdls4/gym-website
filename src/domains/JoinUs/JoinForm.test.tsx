import { fireEvent, render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { JoinForm } from './JoinForm'
import { submitMembership } from './submitMembership'

vi.mock('./submitMembership')
const submit = vi.mocked(submitMembership)

const setup = () => {
  const onSelectionChange = vi.fn()
  render(
    <JoinForm
      selection={{ plan: 'premium', billing: 'yearly' }}
      onSelectionChange={onSelectionChange}
    />
  )
  return { user: userEvent.setup(), onSelectionChange }
}

const fillAndSubmit = async (user: UserEvent) => {
  await user.type(screen.getByLabelText('First name'), 'Ana')
  await user.type(screen.getByLabelText('Last name'), 'Souza')
  await user.type(screen.getByLabelText('Email'), 'ana@example.com')
  await user.type(screen.getByLabelText('Phone'), '31 95555-0100')
  fireEvent.change(screen.getByLabelText('Date of birth'), {
    target: { value: '1995-04-12' }
  })
  await user.click(screen.getByRole('button', { name: /join/i }))
}

describe('JoinForm', () => {
  beforeEach(() => {
    submit.mockReset()
    submit.mockResolvedValue()
  })

  it('explains what is missing and does not submit', async () => {
    const { user } = setup()

    await user.click(screen.getByRole('button', { name: /join/i }))

    const firstName = await screen.findByRole('textbox', { name: 'First name' })
    expect(firstName).toBeInvalid()
    expect(firstName).toHaveAccessibleDescription(/at least 2 characters/i)
    expect(firstName).toHaveFocus()
    expect(screen.getByLabelText('Phone')).toHaveAccessibleDescription(
      'Enter your phone number.'
    )
    expect(submit).not.toHaveBeenCalled()
  })

  it('submits the details with the selected plan and confirms', async () => {
    const { user } = setup()

    await fillAndSubmit(user)

    const confirmation = await screen.findByRole('heading', {
      name: 'Welcome, Ana!'
    })
    expect(confirmation).toHaveFocus()
    expect(submit).toHaveBeenCalledExactlyOnceWith({
      firstName: 'Ana',
      lastName: 'Souza',
      email: 'ana@example.com',
      phone: '31 95555-0100',
      birthdate: '1995-04-12',
      plan: 'premium',
      billing: 'yearly'
    })

    await user.click(screen.getByRole('button', { name: /another person/i }))
    expect(screen.getByLabelText('First name')).toHaveValue('')
  })

  it('disables the button while sending', async () => {
    submit.mockReturnValue(new Promise(() => undefined))
    const { user } = setup()

    await fillAndSubmit(user)

    expect(
      await screen.findByRole('button', { name: 'Sending' })
    ).toBeDisabled()
  })

  it('keeps the data and shows an error when sending fails', async () => {
    submit.mockRejectedValue(new Error('offline'))
    const { user } = setup()

    await fillAndSubmit(user)

    expect(await screen.findByRole('alert')).toHaveTextContent(/try again/i)
    expect(screen.getByLabelText('First name')).toHaveValue('Ana')
  })

  it('reports a plan change', async () => {
    const { user, onSelectionChange } = setup()

    await user.click(screen.getByRole('radio', { name: /basic/i }))

    expect(onSelectionChange).toHaveBeenCalledWith({
      plan: 'basic',
      billing: 'yearly'
    })
  })
})
