import { Button } from '@/components/ui/button'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { navigation } from './navigation'

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 bg-plate-blue text-white">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <a href="#top" aria-label="Strong Fitness, back to top">
          <Logo />
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {navigation.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="block rounded-full px-4 py-2.5 font-semibold hover:bg-white/15"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex">
            <a href="#join">Join now</a>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  )
}
