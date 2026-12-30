import { zodResolver } from '@hookform/resolvers/zod'
import { LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { cn } from '@/lib/utils'
import { plans, type PlanSelection } from '../Plans/planData'
import { joinSchema, type JoinFormValues } from './joinSchema'
import { submitMembership } from './submitMembership'

interface JoinFormProps {
  selection: PlanSelection
  onSelectionChange: (selection: PlanSelection) => void
}

export function JoinForm({ selection, onSelectionChange }: JoinFormProps) {
  const [joinedName, setJoinedName] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting }
  } = useForm<JoinFormValues>({
    resolver: zodResolver(joinSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      birthdate: ''
    }
  })

  const onSubmit = async (values: JoinFormValues) => {
    try {
      await submitMembership({ ...values, ...selection })
      setJoinedName(values.firstName)
      reset()
    } catch {
      setError('root', {
        message: 'We could not complete your registration. Please try again.'
      })
    }
  }

  if (joinedName) {
    return (
      <div>
        <h3
          tabIndex={-1}
          ref={(heading) => {
            heading?.focus()
          }}
          className="text-3xl display outline-none"
        >
          Welcome, {joinedName}!
        </h3>
        <p className="mt-4 text-lg">
          That is the whole sign-up. This is a demo, so your details were not
          sent or saved anywhere.
        </p>
        <Button
          variant="dark"
          className="mt-6"
          onClick={() => {
            setJoinedName(null)
          }}
        >
          Register another person
        </Button>
      </div>
    )
  }

  return (
    <form
      noValidate
      aria-label="Join Strong Fitness"
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event)
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      <fieldset className="sm:col-span-2">
        <legend className="mb-1.5 font-semibold">Plan</legend>
        <div className="grid grid-cols-3 gap-2">
          {plans.map(({ id, name, price }) => (
            <label
              key={id}
              className={cn(
                'relative rounded-lg border-2 border-steel/50 px-1 py-2.5 text-center has-focus-visible:outline-3 has-focus-visible:outline-offset-2',
                id === selection.plan && 'border-rubber bg-rubber text-white'
              )}
            >
              <input
                type="radio"
                name="plan"
                value={id}
                checked={id === selection.plan}
                onChange={() => {
                  onSelectionChange({ ...selection, plan: id })
                }}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              <span className="block text-sm font-bold sm:text-base">
                {name}
              </span>
              <span className="block text-[0.8125rem] sm:text-sm">
                ${price[selection.billing]}/month
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field
        label="First name"
        autoComplete="given-name"
        error={errors.firstName?.message}
        {...register('firstName')}
      />
      <Field
        label="Last name"
        autoComplete="family-name"
        error={errors.lastName?.message}
        {...register('lastName')}
      />
      <Field
        label="Email"
        type="email"
        autoComplete="email"
        className="sm:col-span-2"
        error={errors.email?.message}
        {...register('email')}
      />
      <Field
        label="Phone"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register('phone')}
      />
      <Field
        label="Date of birth"
        type="date"
        autoComplete="bday"
        error={errors.birthdate?.message}
        {...register('birthdate')}
      />
      {errors.root && (
        <p role="alert" className="font-medium text-plate-red sm:col-span-2">
          {errors.root.message}
        </p>
      )}
      <Button
        type="submit"
        variant="dark"
        disabled={isSubmitting}
        className="sm:col-span-2"
      >
        {isSubmitting && (
          <LoaderCircle aria-hidden="true" className="animate-spin" />
        )}
        {isSubmitting ? 'Sending' : 'Join Strong Fitness'}
      </Button>
      <p className="text-sm text-steel sm:col-span-2">
        Demo form: nothing you type is sent or saved.
      </p>
    </form>
  )
}
