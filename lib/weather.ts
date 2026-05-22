export interface WeatherData {
  temperature: number;
  weatherCode: number;
  description: string;
}

const WEATHER_DESCRIPTIONS: Record<number, string> = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Foggy",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Rain showers",
  82: "Heavy showers",
  95: "Thunderstorm",
};

export async function fetchHolwellWeather(): Promise<WeatherData | null> {
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=51.95&longitude=-0.27&current=temperature_2m,weather_code&timezone=Europe/London",
      { next: { revalidate: 600 } }
    );
    if (!response.ok) return null;
    const data = await response.json();
    return {
      temperature: Math.round(data.current.temperature_2m),
      weatherCode: data.current.weather_code,
      description:
        WEATHER_DESCRIPTIONS[data.current.weather_code] || "Unknown",
    };
  } catch {
    return null;
  }
}
