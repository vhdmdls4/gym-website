export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-lg display whitespace-nowrap">
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-8">
        <circle cx="32" cy="32" r="31" className="fill-plate-yellow" />
        <circle
          cx="32"
          cy="32"
          r="21"
          fill="none"
          strokeWidth="4"
          className="stroke-rubber"
        />
        <circle cx="32" cy="32" r="8" className="fill-rubber" />
      </svg>
      Strong Fitness
    </span>
  )
}
