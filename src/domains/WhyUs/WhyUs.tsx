import squatSmall from '@/assets/squat-700.webp'
import squat from '@/assets/squat.webp'

const facts = [
  {
    value: '150 min',
    text: 'of moderate activity a week is the minimum recommended for adults. That is three classes and a walk.'
  },
  {
    value: '2 days',
    text: 'a week of muscle strengthening are recommended on top of it, for all major muscle groups.'
  },
  {
    value: '31%',
    text: 'of adults worldwide are physically inactive. A fixed class time makes it easier to stay in the other 69%.'
  }
]

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-title"
      className="bg-black text-white"
    >
      <div className="grid lg:grid-cols-2">
        <img
          src={squat}
          srcSet={`${squatSmall} 700w, ${squat} 1400w`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          width={1400}
          height={2100}
          loading="lazy"
          alt="Woman with a barbell across her shoulders, about to squat"
          className="h-96 w-full object-cover object-[50%_32%] sm:h-128 lg:order-2 lg:h-full lg:max-h-240"
        />
        <div className="px-[clamp(1rem,4vw,3rem)] py-14 lg:ml-auto lg:max-w-160 lg:py-24">
          <h2
            id="why-us-title"
            className="text-[clamp(2rem,4.2vw,3.5rem)] display"
          >
            Your week needs less than you think
          </h2>
          <p className="mt-5 max-w-prose text-lg text-white/80">
            We build every membership around what health guidelines ask for: a
            few hours of movement a week, with weights on two of the days.
          </p>
          <dl className="mt-10">
            {facts.map(({ value, text }) => (
              <div
                key={value}
                className="grid gap-x-6 gap-y-1 border-t border-white/25 py-6 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="text-4xl display text-plate-yellow">{value}</dt>
                <dd className="text-white/85">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="text-sm text-white/75">
            Sources:{' '}
            <a
              href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html"
              className="underline underline-offset-4 hover:text-white"
            >
              CDC guidelines for adults
            </a>{' '}
            and{' '}
            <a
              href="https://www.who.int/news-room/fact-sheets/detail/physical-activity"
              className="underline underline-offset-4 hover:text-white"
            >
              WHO physical activity fact sheet
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
