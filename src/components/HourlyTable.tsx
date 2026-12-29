import { Droplets, Wind } from 'lucide-react'
import type { ForecastEntry } from '#/lib/weather.types'

interface HourlyTableProps {
  entries: ForecastEntry[]
}

export default function HourlyTable({ entries }: HourlyTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="hourly-table w-full">
        <thead className="hidden border-b border-[var(--line)] sm:table-header-group">
          <tr>
            <th
              scope="col"
              className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-[var(--sea-ink-soft)]"
            >
              Time
            </th>
            <th
              scope="col"
              className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-[var(--sea-ink-soft)]"
              colSpan={2}
            >
              Conditions
            </th>
            <th
              scope="col"
              className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wide text-[var(--sea-ink-soft)]"
            >
              Temp
            </th>
            <th
              scope="col"
              className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wide text-[var(--sea-ink-soft)]"
            >
              Feels Like
            </th>
            <th
              scope="col"
              className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide text-[var(--sea-ink-soft)]"
            >
              <span className="sr-only">Humidity</span>
              <Droplets className="inline-block h-3.5 w-3.5" aria-hidden="true" />
            </th>
            <th
              scope="col"
              className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide text-[var(--sea-ink-soft)]"
            >
              <span className="sr-only">Wind</span>
              <Wind className="inline-block h-3.5 w-3.5" aria-hidden="true" />
            </th>
            <th
              scope="col"
              className="px-3 py-2 text-center text-xs font-semibold uppercase tracking-wide text-[var(--sea-ink-soft)]"
            >
              Rain %
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr
              key={entry.dt}
              className="group border-b border-transparent transition-colors hover:bg-[var(--link-bg-hover)] sm:border-b-[var(--line)] sm:last:border-b-0"
            >
              {/* Time */}
              <td
                data-label="Time"
                className="block px-3 py-3 sm:table-cell sm:w-20 sm:py-2.5"
              >
                <span className="inline-block text-sm font-medium text-[var(--sea-ink)] sm:inline">
                  <span className="mr-2 font-semibold text-[var(--sea-ink-soft)] sm:hidden">
                    Time:
                  </span>
                  {entry.time}
                </span>
              </td>

              {/* Icon */}
              <td className="block px-3 py-2 sm:table-cell sm:w-14 sm:py-2.5">
                <img
                  src={entry.iconUrl}
                  alt={entry.description}
                  width={40}
                  height={40}
                  className="h-10 w-10"
                />
              </td>

              {/* Description */}
              <td
                data-label="Conditions"
                className="block px-3 py-2 sm:table-cell sm:min-w-[140px] sm:py-2.5"
              >
                <span className="block text-sm capitalize text-[var(--sea-ink-soft)] sm:inline">
                  <span className="mr-2 font-semibold sm:hidden">
                    Conditions:
                  </span>
                  {entry.description}
                </span>
              </td>

              {/* Temp */}
              <td
                data-label="Temperature"
                className="block px-3 py-2 sm:table-cell sm:w-20 sm:py-2.5 sm:text-right"
              >
                <span className="text-sm font-semibold text-[var(--sea-ink)]">
                  <span className="mr-2 font-semibold text-[var(--sea-ink-soft)] sm:hidden">
                    Temp:
                  </span>
                  {entry.temp}°F
                </span>
              </td>

              {/* Feels like */}
              <td
                data-label="Feels Like"
                className="block px-3 py-2 sm:table-cell sm:w-24 sm:py-2.5 sm:text-right"
              >
                <span className="text-sm text-[var(--sea-ink-soft)]">
                  <span className="mr-2 font-semibold sm:hidden">
                    Feels Like:
                  </span>
                  Feels {entry.feelsLike}°
                </span>
              </td>

              {/* Humidity */}
              <td
                data-label="Humidity"
                className="block px-3 py-2 sm:table-cell sm:w-20 sm:py-2.5 sm:text-center"
              >
                <span className="flex items-center gap-1.5 text-sm text-[var(--sea-ink-soft)] sm:inline-flex sm:justify-center">
                  <span className="font-semibold sm:hidden">Humidity:</span>
                  <Droplets className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  {entry.humidity}%
                </span>
              </td>

              {/* Wind */}
              <td
                data-label="Wind"
                className="block px-3 py-2 sm:table-cell sm:w-24 sm:py-2.5 sm:text-center"
              >
                <span className="flex items-center gap-1.5 text-sm text-[var(--sea-ink-soft)] sm:inline-flex sm:justify-center">
                  <span className="font-semibold sm:hidden">Wind:</span>
                  <Wind className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                  {entry.windSpeed} mph
                </span>
              </td>

              {/* Precipitation probability */}
              <td
                data-label="Rain Chance"
                className="block px-3 py-2 pb-4 sm:table-cell sm:w-20 sm:py-2.5 sm:pb-2.5 sm:text-center"
              >
                {entry.pop > 0 ? (
                  <span className="inline-block rounded-full bg-[rgba(79,184,178,0.14)] px-2.5 py-1 text-xs font-medium text-[var(--lagoon-deep)] sm:px-2 sm:py-0.5">
                    <span className="mr-1.5 font-semibold sm:hidden">
                      Rain:
                    </span>
                    {Math.round(entry.pop * 100)}%
                  </span>
                ) : (
                  <span className="text-xs text-[var(--sea-ink-soft)] sm:inline">
                    <span className="mr-1.5 font-semibold sm:hidden">
                      Rain:
                    </span>
                    <span className="hidden sm:inline">—</span>
                    <span className="sm:hidden">0%</span>
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
