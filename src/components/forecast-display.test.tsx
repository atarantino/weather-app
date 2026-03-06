// @vitest-environment jsdom

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ForecastDay, ForecastEntry } from '#/lib/weather.types'
import DayCard from './DayCard'
import HourRow from './HourRow'

function makeEntry(overrides: Partial<ForecastEntry> = {}): ForecastEntry {
  return {
    dt: 1,
    time: '9:00 AM',
    temp: 68,
    feelsLike: 66,
    humidity: 55,
    description: 'cloudy',
    icon: '03d',
    iconUrl: 'https://openweathermap.org/img/wn/03d@2x.png',
    windSpeed: 9,
    pop: 0,
    ...overrides,
  }
}

describe('forecast display components', () => {
  it('shows a scan-friendly daily summary with high, low, and dominant conditions', () => {
    const day: ForecastDay = {
      date: '2026-03-06',
      dayLabel: 'Friday, Mar 6',
      entries: [
        makeEntry({ dt: 1, temp: 66, description: 'cloudy' }),
        makeEntry({
          dt: 2,
          time: '12:00 PM',
          temp: 74,
          description: 'clear sky',
          icon: '01d',
          iconUrl: 'https://openweathermap.org/img/wn/01d@2x.png',
        }),
        makeEntry({ dt: 3, time: '3:00 PM', temp: 70, description: 'cloudy' }),
      ],
    }

    render(<DayCard day={day} defaultOpen />)

    const trigger = screen.getByRole('button')
    expect(trigger.textContent).toContain('Friday, Mar 6')
    expect(trigger.textContent).toContain('74')
    expect(trigger.textContent).toContain('66')
    expect(screen.getByText('cloudy', { selector: 'p' })).toBeTruthy()
    expect(trigger.querySelector('img[alt="clear sky"]')).toBeTruthy()
  })

  it('shows the key hourly details needed to scan a 3-hour forecast row', () => {
    render(
      <HourRow
        entry={makeEntry({
          time: '6:00 PM',
          temp: 71,
          feelsLike: 69,
          humidity: 48,
          windSpeed: 12,
          pop: 0.35,
          description: 'light rain',
          icon: '10d',
          iconUrl: 'https://openweathermap.org/img/wn/10d@2x.png',
        })}
      />,
    )

    expect(screen.getByText('6:00 PM')).toBeTruthy()
    expect(screen.getByText('71°F')).toBeTruthy()
    expect(screen.getByText('Feels 69°')).toBeTruthy()
    expect(screen.getByText('48%')).toBeTruthy()
    expect(screen.getByText('12 mph')).toBeTruthy()
    expect(screen.getByText('35%')).toBeTruthy()
    expect(screen.getByAltText('light rain')).toBeTruthy()
  })
})
