import { createServerFn } from '@tanstack/react-start'
import type {
  ForecastData,
  ForecastDay,
  ForecastEntry,
  OpenWeatherResponse,
} from './weather.types'

export const fetchForecast = createServerFn({ method: 'GET' })
  .inputValidator((zip: string) => {
    if (!/^\d{5}$/.test(zip)) {
      throw new Error('Invalid zip code. Please enter a 5-digit US zip code.')
    }
    return zip
  })
  .handler(async ({ data: zip }) => {
    const apiKey = process.env.OPENWEATHER_API_KEY
    if (!apiKey) {
      throw new Error('OPENWEATHER_API_KEY is not configured on the server.')
    }

    const url = `https://api.openweathermap.org/data/2.5/forecast?zip=${zip},US&units=imperial&appid=${apiKey}`
    const res = await fetch(url)

    if (!res.ok) {
      if (res.status === 404) {
        throw new Error(`No weather data found for zip code "${zip}".`)
      }
      throw new Error(`Weather API error: ${res.status} ${res.statusText}`)
    }

    const raw: OpenWeatherResponse = await res.json()
    return shapeForecast(raw)
  })

export function shapeForecast(raw: OpenWeatherResponse): ForecastData {
  const offsetMs = raw.city.timezone * 1000

  const dayMap = new Map<string, ForecastEntry[]>()

  for (const entry of raw.list) {
    // Compute local date using the city's UTC offset
    const localMs = entry.dt * 1000 + offsetMs
    const localDate = new Date(localMs)
    const dateKey = localDate.toISOString().slice(0, 10)

    if (!dayMap.has(dateKey) && dayMap.size >= 5) {
      continue
    }

    // Format time in local timezone
    const hours = localDate.getUTCHours()
    const minutes = localDate.getUTCMinutes()
    const ampm = hours >= 12 ? 'PM' : 'AM'
    const h = hours % 12 || 12
    const time = `${h}:${minutes.toString().padStart(2, '0')} ${ampm}`

    const w = entry.weather[0]
    const shaped: ForecastEntry = {
      dt: entry.dt,
      time,
      temp: Math.round(entry.main.temp),
      feelsLike: Math.round(entry.main.feels_like),
      humidity: entry.main.humidity,
      description: w.description,
      icon: w.icon,
      iconUrl: `https://openweathermap.org/img/wn/${w.icon}@2x.png`,
      windSpeed: Math.round(entry.wind.speed),
      pop: entry.pop,
    }

    const existing = dayMap.get(dateKey) ?? []
    existing.push(shaped)
    dayMap.set(dateKey, existing)
  }

  const days: ForecastDay[] = Array.from(dayMap.entries()).map(
    ([dateStr, entries]) => {
      const d = new Date(dateStr + 'T12:00:00Z')
      return {
        date: dateStr,
        dayLabel: d.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
          timeZone: 'UTC',
        }),
        entries,
      }
    },
  )

  return {
    city: raw.city.name,
    country: raw.city.country,
    days,
  }
}
