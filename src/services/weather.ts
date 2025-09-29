import type { WeatherResponse } from "../types/weather";

export async function fetchWeather(
  coords: { lat: number; lon: number },
  signal?: AbortSignal
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: String(coords.lat),
    longitude: String(coords.lon),
    current:
      "temperature_2m,apparent_temperature,wind_speed_10m,relative_humidity_2m",
    daily:
      "temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode",
      hourly: "temperature_2m,weathercode,precipitation_probability",
    timezone: "auto",
  });
  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const r = await fetch(url, { signal });
  if (!r.ok) throw new Error("Forecast failed");
  return (await r.json()) as WeatherResponse;
}
