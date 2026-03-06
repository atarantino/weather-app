// Raw OpenWeather API response types
export interface OpenWeatherResponse {
  cod: string
  message: number
  cnt: number
  list: OpenWeatherEntry[]
  city: {
    id: number
    name: string
    coord: { lat: number; lon: number }
    country: string
    population: number
    timezone: number
    sunrise: number
    sunset: number
  }
}

export interface OpenWeatherEntry {
  dt: number
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  clouds: { all: number }
  wind: {
    speed: number
    deg: number
    gust?: number
  }
  visibility: number
  pop: number
  rain?: { '3h': number }
  snow?: { '3h': number }
  sys: { pod: string }
  dt_txt: string
}

// Shaped types for the UI
export interface ForecastEntry {
  dt: number
  time: string
  temp: number
  feelsLike: number
  humidity: number
  description: string
  icon: string
  iconUrl: string
  windSpeed: number
  pop: number
}

export interface ForecastDay {
  date: string
  dayLabel: string
  entries: ForecastEntry[]
}

export interface ForecastData {
  city: string
  country: string
  days: ForecastDay[]
}
