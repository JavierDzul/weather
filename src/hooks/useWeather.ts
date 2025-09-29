import { useEffect, useRef, useState } from "react";
import { fetchWeather } from "../services/weather";
import type { Nullable, Place, WeatherResponse } from "../types/weather";

export function useWeather(place: Nullable<Place>) {
  const [data, setData] = useState<Nullable<WeatherResponse>>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!place) return;
    setError("");
    setLoading(true);
    setData(null);

    abortRef.current?.abort();
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    fetchWeather({ lat: place.lat, lon: place.lon }, ctrl.signal)
      .then(setData)
      .catch((e: unknown) => {
        if ((e as { name?: string })?.name !== "AbortError") {
          setError("No se pudo cargar el clima. Intenta denuevo.");
          console.error(e);
        }
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  }, [place]);

  return { data, loading, error, setError };
}
