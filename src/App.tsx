import { useEffect, useMemo, useState, type JSX } from "react";
import "../src/styles/App.css";

import Header from "./components/Header";
import SearchBox from "./components/SearchBox";
import ErrorBanner from "./components/ErrorBanner";
import CurrentCard from "./components/CurrentCard";
import DaysGrid from "./components/DaysGrid";
import HourlyStrip from "./components/HourlyStrip";

import type { Unit, Place, Nullable } from "./types/weather";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useGeolocation } from "./hooks/useGeolocation";
import { useWeather } from "./hooks/useWeather";
import { geocodeCity } from "./services/geocode";
import { C_TO_F } from "./utils/units";

export default function App(): JSX.Element {
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<Place[]>([]);
  const [place, setPlace] = useState<Nullable<Place>>(null);
  const [unit, setUnit] = useState<Unit>("C");

  const debouncedQuery = useDebouncedValue(query, 350);
  const { usingGeo, error: geoErr, getMyLocation, setError: setGeoErr } = useGeolocation();
  const { data, loading, error: wxErr,  } = useWeather(place);
  

  //Javier: siempre asegurense the para hacer cualquier petición pasar una debouncedQuery, estamos usando 
  // apis gratuitas, no nos vayan a dar ban xd

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!debouncedQuery.trim()) { setMatches([]); return; }
      try {
        const res = await geocodeCity(debouncedQuery.trim());
        if (!alive) return;
        setMatches(res);
      } catch { if (!alive) return; }
    })();
    return () => { alive = false; };
  }, [debouncedQuery]);

  
  const pickPlace = (m: Place) => {
    setPlace(m);
    setMatches([]);
    setQuery(`${m.name}${m.admin ? ", " + m.admin : ""}`);
  };

  
  // Javier: Gil, este use effect esta aqui porque si no, no lograba desaparecer el mensaje de error, igual y hay alguna otra forma mejor de hacerlo
  useEffect(() => 
    { if (geoErr) setGeoErr(""); }, 
  [query]);

  const current = data?.current;
  const daily = data?.daily;

  const currentTemp = useMemo<number | null>(() => {
    if (!current) return null;
    return unit === "C" ? current.temperature_2m : C_TO_F(current.temperature_2m);
  }, [current, unit]);

  const apparent = useMemo<number | null>(() => {
    if (!current) return null;
    return unit === "C" ? current.apparent_temperature : C_TO_F(current.apparent_temperature);
  }, [current, unit]);

  const mergedError = geoErr || wxErr;

  const hourly = data?.hourly;

  return (
    
<>




    <div className="wx-shell">
      <Header
        usingGeo={usingGeo}
        onUseLocation={() => getMyLocation((p) => setPlace(p))}
        unit={unit}
        onChangeUnit={setUnit}
        />

      <SearchBox
        value={query}
        onChange={setQuery}
        matches={matches}
        onPick={pickPlace}
        />

      <ErrorBanner text={mergedError} />
      
      {!data  && 
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        <img
          src="./src/assets/solecito.webp"
          alt="Solecito"
          style={{ height: '15vw', marginBottom: 30, marginTop: 30, marginLeft: 12 }}
          />
        </div>
        }

      {!place && <p style={{ color: "#6b7b93" }}>Busca una ciudad para empezar o usa tu ubicación.</p>}
      {place && <p style={{ color: "#7d8aa5", marginBottom: 12, fontWeight: 500, fontSize: "1.1rem" }}>
        {place.name}{place.admin ? ` — ${place.admin}` : ""}
      </p>}

      {loading && <p>Cargando…</p>}

      {data && !loading && current && daily && (
        <>
          <CurrentCard
            temp={currentTemp!}
            unit={unit}
            apparent={apparent!}
            wind={current.wind_speed_10m}
            humidity={current.relative_humidity_2m}
            weatherCode={daily.weathercode?.[0] ?? 0}
            />
          
          {hourly && (
            <HourlyStrip unit={unit} hourly={hourly} hours={12} />
          )}

          <DaysGrid unit={unit} daily={daily} />

          
        </>
      )}
    </div>
      </>
  );
}
