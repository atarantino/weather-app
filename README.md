# Weather Forecast App

A 5-day weather forecast app built with TanStack Start. Enter a US zip code
to see detailed 3-hour interval forecasts including temperature, humidity,
wind speed, and conditions.

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```
3. Get a free API key from [OpenWeather](https://openweathermap.org/api)
4. Create a `.env` file in the project root:
   ```
   OPENWEATHER_API_KEY=your_api_key_here
   ```
5. Start the dev server:
   ```bash
   pnpm dev
   ```
   The app runs at http://localhost:3000

## Usage

- Visit the home page and enter a 5-digit US zip code
- View the 5-day forecast at `/weather/{zip}` (e.g., `/weather/90210`)
- Each day can be expanded to show 3-hour interval details

## Tech Stack

- **TanStack Start** — React SSR framework
- **TanStack Router** — File-based routing with type safety
- **Tailwind CSS v4** — Utility-first styling with shadcn/ui components
- **OpenWeather API** — 5-day/3-hour forecast data
- **Netlify** — Deployment target

## Scripts

| Command       | Description                    |
| ------------- | ------------------------------ |
| `pnpm dev`    | Start dev server (port 3000)   |
| `pnpm build`  | Production build               |
| `pnpm test`   | Run tests (vitest)             |
| `pnpm lint`   | Lint with eslint               |
| `pnpm format` | Check formatting with prettier |
| `pnpm check`  | Fix lint + format issues       |

## Deployment

The app is configured for Netlify deployment. Set `OPENWEATHER_API_KEY` as
an environment variable in the Netlify dashboard under
**Site Settings > Environment Variables**.
