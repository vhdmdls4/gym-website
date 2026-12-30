import { z } from 'zod'

export const MINIMUM_AGE = 16

/** Age in full years. `birthdate` is the YYYY-MM-DD value of a date input. */
export function getAge(birthdate: string, today = new Date()): number {
  const [year = NaN, month = NaN, day = NaN] = birthdate.split('-').map(Number)
  const hadBirthday =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day)

  return today.getFullYear() - year - (hadBirthday ? 0 : 1)
}

const countDigits = (value: string) => value.replace(/\D/g, '').length

const name = (label: string) =>
  z
    .string()
    .trim()
    .min(2, `${label} needs at least 2 characters.`)
    .max(50, `${label} can have up to 50 characters.`)

export const joinSchema = z.object({
  firstName: name('First name'),
  lastName: name('Last name'),
  email: z.email('Enter an email like name@example.com.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Enter your phone number.')
    .regex(/^\+?[\d\s().-]+$/, 'Use only numbers and phone symbols.')
    .refine(
      (value) => countDigits(value) >= 10 && countDigits(value) <= 15,
      'Enter 10 to 15 digits, including the area code.'
    ),
  birthdate: z.iso
    .date('Enter your date of birth.')
    .refine(
      (value) => getAge(value) >= MINIMUM_AGE,
      `You need to be at least ${MINIMUM_AGE} to join.`
    )
    .refine((value) => getAge(value) <= 120, 'Check the year of birth.')
})

export type JoinFormValues = z.infer<typeof joinSchema>
