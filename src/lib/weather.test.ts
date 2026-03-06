import { describe, expect, it } from 'vitest'
import { shapeForecast } from '#/lib/weather'
import type { OpenWeatherEntry, OpenWeatherResponse } from '#/lib/weather.types'

function makeEntry(
  isoTime: string,
  overrides: Partial<OpenWeatherEntry> = {},
): OpenWeatherEntry {
  const dt = Math.floor(new Date(isoTime).getTime() / 1000)

  return {
    dt,
    main: {
      temp: 70,
      feels_like: 68,
      temp_min: 69,
      temp_max: 71,
      pressure: 1012,
      humidity: 55,
      ...(overrides.main ?? {}),
    },
    weather: [
      {
        id: 800,
        main: 'Clear',
        description: 'clear sky',
        icon: '01d',
        ...overrides.weather?.[0],
      },
    ],
    clouds: {
      all: 0,
      ...(overrides.clouds ?? {}),
    },
    wind: {
      speed: 8,
      deg: 180,
      ...(overrides.wind ?? {}),
    },
    visibility: overrides.visibility ?? 10000,
    pop: overrides.pop ?? 0,
    sys: {
      pod: 'd',
      ...(overrides.sys ?? {}),
    },
    dt_txt: overrides.dt_txt ?? isoTime.replace('T', ' ').replace('Z', ''),
    rain: overrides.rain,
    snow: overrides.snow,
  }
}

function makeResponse(
  list: OpenWeatherEntry[],
  timezone = 0,
): OpenWeatherResponse {
  return {
    cod: '200',
    message: 0,
    cnt: list.length,
    list,
    city: {
      id: 1,
      name: 'Beverly Hills',
      coord: { lat: 34.0736, lon: -118.4004 },
      country: 'US',
      population: 0,
      timezone,
      sunrise: 0,
      sunset: 0,
    },
  }
}

describe('shapeForecast', () => {
  it('limits the forecast to the first 5 local days', () => {
    const list = Array.from({ length: 6 }, (_, dayIndex) =>
      makeEntry(`2026-03-0${dayIndex + 1}T12:00:00Z`, {
        main: {
          temp: 65 + dayIndex,
          feels_like: 64 + dayIndex,
          temp_min: 64 + dayIndex,
          temp_max: 66 + dayIndex,
          pressure: 1012,
          humidity: 50,
        },
      }),
    )

    const forecast = shapeForecast(makeResponse(list))

    expect(forecast.days).toHaveLength(5)
    expect(forecast.days.map((day) => day.date)).toEqual([
      '2026-03-01',
      '2026-03-02',
      '2026-03-03',
      '2026-03-04',
      '2026-03-05',
    ])
  })

  it('groups entries by local day and formats local times for scanning', () => {
    const list = [
      makeEntry('2026-03-02T01:00:00Z'),
      makeEntry('2026-03-02T04:00:00Z'),
      makeEntry('2026-03-02T06:00:00Z'),
    ]

    const forecast = shapeForecast(makeResponse(list, -5 * 60 * 60))

    expect(forecast.days).toHaveLength(2)
    expect(forecast.days[0]?.date).toBe('2026-03-01')
    expect(forecast.days[0]?.entries.map((entry) => entry.time)).toEqual([
      '8:00 PM',
      '11:00 PM',
    ])
    expect(forecast.days[1]?.date).toBe('2026-03-02')
    expect(forecast.days[1]?.entries.map((entry) => entry.time)).toEqual([
      '1:00 AM',
    ])
  })
})
