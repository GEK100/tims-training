import { fetchHolwellWeather } from "@/lib/weather";

export default async function WeatherWidget() {
  const weather = await fetchHolwellWeather();
  if (!weather) return null;

  return (
    <div className="font-mono text-xs text-cream/70 mt-4">
      <div className="uppercase tracking-wider">In Holwell, now</div>
      <div className="text-cream text-sm mt-1">
        {weather.temperature}&deg;C &middot;{" "}
        {weather.description.toLowerCase()}
      </div>
    </div>
  );
}
