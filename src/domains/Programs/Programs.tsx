import { programs } from './programData'

export function Programs() {
  return (
    <section id="programs" aria-labelledby="programs-title">
      <div className="container-page pt-16 pb-12 lg:pt-28">
        <h2
          id="programs-title"
          className="max-w-3xl text-[clamp(2rem,4.6vw,3.75rem)] display"
        >
          Four programs, all coached
        </h2>
        <ul className="mt-10">
          {programs.map(({ id, name, description, duration, level }) => (
            <li
              key={id}
              className="grid gap-x-10 gap-y-2 border-t-2 border-rubber py-7 md:grid-cols-[1fr_1.2fr_9rem] md:items-baseline"
            >
              <h3 className="text-3xl display lg:text-4xl">{name}</h3>
              <p className="max-w-prose text-lg">{description}</p>
              <p className="flex gap-4 text-steel md:block">
                <span className="block font-bold text-rubber">{duration}</span>
                <span className="block">{level}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
