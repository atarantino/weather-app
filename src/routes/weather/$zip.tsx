import {
  createFileRoute,
  Link
  
} from '@tanstack/react-router'
import type {ErrorComponentProps} from '@tanstack/react-router';
import { fetchForecast } from '#/lib/weather'
import ForecastView from '#/components/ForecastView'

export const Route = createFileRoute('/weather/$zip')({
  head: ({ params }) => ({
    meta: [{ title: `Weather for ${params.zip} | Weather Forecast` }],
  }),
  loader: async ({ params }) => {
    return fetchForecast({ data: params.zip })
  },
  errorComponent: WeatherError,
  component: WeatherPage,
})

function WeatherPage() {
  const forecast = Route.useLoaderData()
  const { zip } = Route.useParams()

  return (
    <main className="page-wrap px-4 pb-8 pt-8">
      <ForecastView forecast={forecast} zip={zip} />
    </main>
  )
}

function WeatherError({ error }: ErrorComponentProps) {
  const message =
    error instanceof Error
      ? error.message
      : 'Failed to load weather data. Please try again.'

  return (
    <main className="page-wrap px-4 pb-8 pt-8">
      <section className="island-shell rise-in rounded-[2rem] p-6 text-center sm:p-10">
        <h1 className="display-title mb-3 text-2xl font-bold text-[var(--sea-ink)] sm:text-3xl">
          Something went wrong
        </h1>
        <p className="mb-6 text-[var(--sea-ink-soft)]">{message}</p>
        <Link
          to="/"
          className="inline-block rounded-full border border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] px-5 py-2.5 text-sm font-semibold text-[var(--lagoon-deep)] no-underline transition hover:-translate-y-0.5 hover:bg-[rgba(79,184,178,0.24)]"
        >
          Try another zip code
        </Link>
      </section>
    </main>
  )
}
