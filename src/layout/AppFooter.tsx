import { Logo } from './Logo'
import { navigation } from './navigation'

const staffedHours = [
  { days: 'Monday to Friday', hours: '5:00 to 23:00' },
  { days: 'Saturday', hours: '8:00 to 20:00' },
  { days: 'Sunday', hours: '9:00 to 14:00' }
]

const linkStyles = 'underline underline-offset-4 hover:text-plate-yellow'

export function AppFooter() {
  return (
    <footer className="bg-rubber text-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1.4fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-white/75">
            Strong Fitness is a fictional gym. Its plans, prices and classes are
            sample content for a portfolio project.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="inline-block py-1 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-bold">Staffed hours</h2>
          <dl className="mt-3 space-y-2">
            {staffedHours.map(({ days, hours }) => (
              <div key={days} className="flex justify-between gap-4">
                <dt className="text-white/75">{days}</dt>
                <dd className="tabular-nums">{hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-white/20">
        <p className="container-page py-6 text-white/75">
          Built by{' '}
          <a href="https://github.com/vhdmdls4" className={linkStyles}>
            Victor Hugo Martins
          </a>
          . Source code on{' '}
          <a
            href="https://github.com/vhdmdls4/gym-website"
            className={linkStyles}
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </footer>
  )
}
