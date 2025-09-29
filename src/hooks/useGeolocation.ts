import { useState } from "react";
import type { Place } from "../types/weather";

export function useGeolocation() {
  const [usingGeo, setUsingGeo] = useState(false);
  const [error, setError] = useState<string>("");

  const getMyLocation = (onPlace: (p: Place) => void) => {
    if (!("geolocation" in navigator)) {
      setError("La geolocación no esta disponible.");
      return;
    }
    setUsingGeo(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        onPlace({ name: "Mi Ubicación", admin: "", lat, lon });
        setUsingGeo(false);
      },
      (e) => {
        setUsingGeo(false);
        setError("No pudimos obtener tu ubicacón. Checa permisos.");
        console.error(e);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return { usingGeo, error, getMyLocation, setError };
}

/* Javier: Gil deberiamos de ver que más datos nos puede dar del cliente, maybe algunas chistosadas pueden salir de aqui
    de momento le dejare como "mi ubicación", pero si se puede mejorar, pues mejor :D 
*/
