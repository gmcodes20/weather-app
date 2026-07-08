import { useState } from 'react'

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

function App() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function fetchWeather(cityName) {
    if (!cityName.trim()) return

    setLoading(true)
    setError(null)
    setWeather(null)

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&units=metric&appid=${API_KEY}`
      )

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`Couldn't find "${cityName}". Check the spelling?`)
        }
        throw new Error('Something went wrong fetching the weather.')
      }

      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    fetchWeather(city)
  }

  return (
    <div className="app">
      <h1>Weather Check</h1>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter a city name..."
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p className="temp">{Math.round(weather.main.temp)}°C</p>
          <p className="description">{weather.weather[0].description}</p>
          <div className="details">
            <span>Feels like: {Math.round(weather.main.feels_like)}°C</span>
            <span>Humidity: {weather.main.humidity}%</span>
            <span>Wind: {weather.wind.speed} m/s</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
