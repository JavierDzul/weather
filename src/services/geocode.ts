import type { GeocodeAPIResult, Place } from "../types/weather.ts";

export async function geocodeCity(q: string): Promise<Place[]> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5`;
  const r = await fetch(url);
  if (!r.ok) throw new Error("Geocoding failed");
  const data = (await r.json()) as GeocodeAPIResult;
  return (data.results ?? []).map((p) => ({
    name: p.name,
    admin: [p.admin1, p.country].filter(Boolean).join(", "),
    lat: p.latitude,
    lon: p.longitude,
  }));
}
