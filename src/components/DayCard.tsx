import { ChevronDown } from 'lucide-react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '#/components/ui/collapsible'
import { Card } from '#/components/ui/card'
import type { ForecastDay } from '#/lib/weather.types'
import HourRow from './HourRow'
import { cn } from '#/lib/utils'

interface DayCardProps {
  day: ForecastDay
  defaultOpen?: boolean
}

export default function DayCard({ day, defaultOpen = false }: DayCardProps) {
  const temps = day.entries.map((e) => e.temp)
  const high = Math.max(...temps)
  const low = Math.min(...temps)

  // Most common weather description
  const descCounts = new Map<string, number>()
  for (const e of day.entries) {
    descCounts.set(e.description, (descCounts.get(e.description) ?? 0) + 1)
  }
  const dominantDesc =
    [...descCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? ''

  // Icon from the midday entry
  const middayEntry = day.entries[Math.floor(day.entries.length / 2)]

  return (
    <Collapsible defaultOpen={defaultOpen}>
      <Card className="island-shell gap-0 overflow-hidden border-[var(--line)] bg-transparent py-0 shadow-none">
        <CollapsibleTrigger className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left sm:px-6 sm:py-5">
          <div className="flex items-center gap-3 sm:gap-4">
            <img
              src={middayEntry.iconUrl}
              alt={middayEntry.description}
              width={48}
              height={48}
              className="h-12 w-12"
            />
            <div>
              <h2 className="text-base font-semibold text-[var(--sea-ink)] sm:text-lg">
                {day.dayLabel}
              </h2>
              <p className="text-sm capitalize text-[var(--sea-ink-soft)]">
                {dominantDesc}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-[var(--sea-ink)]">
              {high}° / {low}°
            </span>
            <ChevronDown
              className={cn(
                'h-5 w-5 text-[var(--sea-ink-soft)] transition-transform',
                'group-data-[state=open]:rotate-180',
              )}
            />
          </div>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <div className="border-t border-[var(--line)] px-2 py-2 sm:px-3">
            {day.entries.map((entry) => (
              <HourRow key={entry.dt} entry={entry} />
            ))}
          </div>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}
