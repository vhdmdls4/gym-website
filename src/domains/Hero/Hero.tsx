import athleteSmall from '@/assets/athlete-480.webp'
import athlete from '@/assets/athlete.webp'
import { PlateDisc } from '@/components/PlateDisc'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="overflow-hidden bg-plate-blue text-white"
    >
      <div className="container-page grid items-center gap-x-8 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-2">
        <div className="pt-8 pb-10 lg:py-16">
          <h1
            id="hero-title"
            className="text-[clamp(2.6rem,6.2vw,5rem)] display"
          >
            <span className="block">Get fit.</span>
            <span className="block">Get strong.</span>
            <span className="block">Get healthy.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg lg:text-xl">
            A serious strength floor, coached classes every day of the week, and
            memberships you can understand in a minute.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#plans">See plans</a>
            </Button>
            <Button asChild variant="outline">
              <a href="#schedule">Class schedule</a>
            </Button>
          </div>
        </div>
        <div className="relative flex h-88 items-start justify-center sm:h-120 lg:h-full lg:items-end">
          <PlateDisc
            weight={25}
            color="var(--color-plate-red)"
            className="rolling-plate absolute top-0 left-1/2 w-[min(125%,34rem)] -translate-x-1/2 lg:top-1/2 lg:w-[min(112%,46rem)] lg:-translate-y-1/2"
          />
          <img
            src={athlete}
            srcSet={`${athleteSmall} 480w, ${athlete} 821w`}
            sizes="(min-width: 1024px) 40vw, 90vw"
            width={821}
            height={1080}
            alt="Athlete looking down while holding a dumbbell in each hand"
            fetchPriority="high"
            className="relative w-[min(90%,26rem)] max-w-none lg:max-h-[calc(100svh-6rem)] lg:w-auto lg:max-w-full lg:object-contain lg:object-bottom"
          />
        </div>
      </div>
    </section>
  )
}
