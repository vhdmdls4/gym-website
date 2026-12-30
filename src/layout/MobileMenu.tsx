import { Menu, X } from 'lucide-react'
import { Dialog } from 'radix-ui'
import { Button } from '@/components/ui/button'
import { navigation } from './navigation'

export function MobileMenu() {
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label="Open menu"
        className="grid size-12 place-items-center rounded-full lg:hidden"
      >
        <Menu aria-hidden="true" className="size-7" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-rubber/60" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col overflow-y-auto bg-rubber p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-semibold">Menu</Dialog.Title>
            <Dialog.Close
              aria-label="Close menu"
              className="grid size-12 place-items-center rounded-full"
            >
              <X aria-hidden="true" className="size-7" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile" className="my-8">
            <ul>
              {navigation.map(({ href, label }) => (
                <li key={href} className="border-t border-white/20">
                  <Dialog.Close asChild>
                    <a href={href} className="block py-4 text-3xl display">
                      {label}
                    </a>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>
          <Dialog.Close asChild>
            <Button asChild className="mt-auto">
              <a href="#join">Join now</a>
            </Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
