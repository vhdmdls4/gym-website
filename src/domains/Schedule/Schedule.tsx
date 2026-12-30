import { Tabs } from 'radix-ui'
import { useState } from 'react'
import { Segmented } from '@/components/ui/segmented'
import { cn } from '@/lib/utils'
import { programs, type ProgramId } from '../Programs/programData'
import {
  getClasses,
  getDayName,
  WEEK,
  type ProgramFilter
} from './scheduleData'

const programStyles: Record<ProgramId, string> = {
  strength: 'bg-plate-red',
  conditioning: 'bg-plate-yellow',
  cycling: 'bg-plate-blue',
  mobility: 'bg-plate-green'
}

const programNames = Object.fromEntries(
  programs.map(({ id, name }) => [id, name])
) as Record<ProgramId, string>

const filterOptions: { value: ProgramFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  ...programs.map(({ id, name }) => ({ value: id, label: name }))
]

export function Schedule() {
  const [filter, setFilter] = useState<ProgramFilter>('all')
  const [today] = useState(() => getDayName(new Date()))

  return (
    <section id="schedule" aria-labelledby="schedule-title">
      <div className="container-page pt-8 pb-16 lg:pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="schedule-title"
            className="text-[clamp(2rem,4.6vw,3.75rem)] display"
          >
            This week’s classes
          </h2>
          <Segmented
            legend="Filter classes by program"
            options={filterOptions}
            value={filter}
            onChange={setFilter}
          />
        </div>

        <Tabs.Root defaultValue={today} className="mt-8">
          <Tabs.List
            aria-label="Day of the week"
            className="grid grid-cols-7 border-b-2 border-rubber"
          >
            {WEEK.map((day) => (
              <Tabs.Trigger
                key={day}
                value={day}
                className="min-h-12 rounded-t-lg text-sm font-bold hover:bg-line data-[state=active]:bg-rubber data-[state=active]:text-white sm:text-base"
              >
                <span className="lg:hidden">{day.slice(0, 3)}</span>
                <span className="hidden lg:inline">{day}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {WEEK.map((day) => {
            const classes = getClasses(day, filter)

            return (
              <Tabs.Content key={day} value={day} className="min-h-80">
                {classes.length > 0 ? (
                  <ul>
                    {classes.map(({ time, name, program }) => (
                      <li
                        key={time}
                        className="grid grid-cols-[4.5rem_1fr] items-center gap-x-4 border-b border-line py-4 sm:grid-cols-[8rem_1fr_10rem]"
                      >
                        <time className="text-xl display tabular-nums sm:text-3xl">
                          {time}
                        </time>
                        <span className="text-lg font-semibold sm:text-xl">
                          {name}
                        </span>
                        <span className="col-start-2 flex items-center gap-2 text-steel sm:col-start-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              'size-3 rounded-full',
                              programStyles[program]
                            )}
                          />
                          {programNames[program]}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="py-8 text-lg">
                    No {filter === 'all' ? '' : `${programNames[filter]} `}
                    classes on {day}. Try another day or show all programs.
                  </p>
                )}
              </Tabs.Content>
            )
          })}
        </Tabs.Root>
      </div>
    </section>
  )
}
