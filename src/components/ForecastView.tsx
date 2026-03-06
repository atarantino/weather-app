import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import type { ForecastData } from '#/lib/weather.types'
import DayCard from './DayCard'
import ZipSearch from './ZipSearch'

interface ForecastViewProps {
  forecast: ForecastData
  zip: string
}

export default function ForecastView({ forecast, zip }: ForecastViewProps) {
  return (
    <>
      {/* City header */}
      <Card className="island-shell rise-in relative mb-6 overflow-hidden rounded-[2rem] border-[var(--line)] bg-transparent shadow-none">
        <div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]" />
        <CardHeader className="px-6 pt-8 sm:px-10 sm:pt-10">
          <p className="island-kicker mb-1">5-Day Forecast</p>
          <CardTitle className="display-title text-3xl font-bold text-[var(--sea-ink)] sm:text-5xl">
            {forecast.city}, {forecast.country}
          </CardTitle>
          <p className="text-[var(--sea-ink-soft)]">Zip code {zip}</p>
        </CardHeader>
        <CardContent className="px-6 pb-8 sm:px-10 sm:pb-10">
          <ZipSearch compact />
        </CardContent>
      </Card>

      {/* Day-by-day forecast */}
      <div className="space-y-4">
        {forecast.days.map((day, i) => (
          <DayCard key={day.date} day={day} defaultOpen={i === 0} />
        ))}
      </div>
    </>
  )
}
