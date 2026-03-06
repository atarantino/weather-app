import { createFileRoute } from '@tanstack/react-router'
import ZipSearch from '#/components/ZipSearch'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [{ title: 'Weather Forecast | 5-Day Forecast by Zip Code' }],
  }),
  component: Home,
})

function Home() {
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]" />
        <p className="island-kicker mb-3">5-Day Weather Forecast</p>
        <h1 className="display-title mb-5 max-w-3xl text-4xl font-bold leading-[1.02] tracking-tight text-[var(--sea-ink)] sm:text-6xl">
          Check your local forecast.
        </h1>
        <p className="mb-8 max-w-2xl text-base text-[var(--sea-ink-soft)] sm:text-lg">
          Enter a US zip code to see a detailed 5-day forecast with 3-hour
          intervals including temperature, humidity, wind, and conditions.
        </p>
        <ZipSearch />
      </section>
    </main>
  )
}
