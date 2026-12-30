import { describe, expect, it } from 'vitest'
import { getAge, joinSchema } from './joinSchema'

const valid = {
  firstName: 'Ana',
  lastName: 'Souza',
  email: 'ana@example.com',
  phone: '+55 (31) 5555-0100',
  birthdate: '1995-04-12'
}

describe('getAge', () => {
  const today = new Date(2026, 5, 15)

  it.each([
    ['2010-06-14', 16],
    ['2010-06-15', 16],
    ['2010-06-16', 15],
    ['2010-12-01', 15]
  ])('%s is %i years old on 15 June 2026', (birthdate, age) => {
    expect(getAge(birthdate, today)).toBe(age)
  })
})

describe('joinSchema', () => {
  it('accepts a complete registration', () => {
    expect(joinSchema.safeParse(valid).success).toBe(true)
  })

  it.each([
    ['firstName', ' A '],
    ['lastName', 'x'.repeat(51)],
    ['email', 'ana@example'],
    ['phone', '555-0100'],
    ['phone', 'call me maybe 5555550100'],
    ['birthdate', ''],
    ['birthdate', '2999-01-01'],
    ['birthdate', '1800-01-01']
  ])('rejects %s "%s"', (field, value) => {
    const result = joinSchema.safeParse({ ...valid, [field]: value })

    expect(result.error?.issues[0]?.path).toEqual([field])
  })
})
