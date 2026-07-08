# Weather App

A simple React + Vite app that fetches live weather data from OpenWeatherMap.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Get a free API key from https://openweathermap.org/api
   (Sign up → API keys tab → copy the default key. It can take a few minutes to activate.)

3. Copy `.env.example` to `.env` and paste in your key:
   ```bash
   cp .env.example .env
   ```
   Then edit `.env`:
   ```
   VITE_WEATHER_API_KEY=your_actual_key_here
   ```

4. Run the dev server:
   ```bash
   npm run dev
   ```
   Open the printed local URL (usually http://localhost:5173) in your browser.

## Build for production (for EC2 deployment later)

```bash
npm run build
```

This creates a `dist/` folder with static HTML/CSS/JS — that's what you'll
eventually copy to your EC2 instance and serve with Nginx.

## How it works

- `src/App.jsx` — the whole app: input field, fetch logic, loading/error states, and the weather display
- `src/App.css` — styling
- `.env` — holds your API key (never commit this file — it's already in `.gitignore`)
