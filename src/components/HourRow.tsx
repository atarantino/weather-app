import { Droplets, Wind } from 'lucide-react'
import type { ForecastEntry } from '#/lib/weather.types'

interface HourRowProps {
  entry: ForecastEntry
}

export default function HourRow({ entry }: HourRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-[var(--link-bg-hover)] sm:gap-4">
      {/* Time */}
      <span className="w-16 shrink-0 text-sm font-medium text-[var(--sea-ink)]">
        {entry.time}
      </span>

      {/* Icon */}
      <img
        src={entry.iconUrl}
        alt={entry.description}
        width={40}
        height={40}
        className="h-10 w-10 shrink-0"
      />

      {/* Description */}
      <span className="min-w-0 flex-1 truncate text-sm capitalize text-[var(--sea-ink-soft)]">
        {entry.description}
      </span>

      {/* Temp */}
      <span className="w-12 shrink-0 text-right text-sm font-semibold text-[var(--sea-ink)]">
        {entry.temp}°F
      </span>

      {/* Feels like */}
      <span className="hidden w-16 shrink-0 text-right text-xs text-[var(--sea-ink-soft)] sm:block">
        Feels {entry.feelsLike}°
      </span>

      {/* Humidity */}
      <span className="hidden items-center gap-1 text-xs text-[var(--sea-ink-soft)] sm:flex">
        <Droplets className="h-3 w-3" />
        {entry.humidity}%
      </span>

      {/* Wind */}
      <span className="hidden items-center gap-1 text-xs text-[var(--sea-ink-soft)] sm:flex">
        <Wind className="h-3 w-3" />
        {entry.windSpeed} mph
      </span>

      {/* Precipitation probability */}
      {entry.pop > 0 && (
        <span className="shrink-0 rounded-full bg-[rgba(79,184,178,0.14)] px-2 py-0.5 text-xs font-medium text-[var(--lagoon-deep)]">
          {Math.round(entry.pop * 100)}%
        </span>
      )}
    </div>
  )
}
