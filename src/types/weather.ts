export type Unit = "C" | "F";

export type GeocodeAPIResult = {
  results?: Array<{
    name: string;
    admin1?: string;
    country?: string;
    latitude: number;
    longitude: number;
  }>;
};

export type Place = {
  name: string;
  admin: string;
  lat: number;
  lon: number;
};

// Javier: Gil, estos tipos los sace de la documentación de la api de meteo, pero no estoy seguro si así se deben de usar xd
// el oraculo dice que así esta bien, pero pues si llegamos a cambiar de api, deberiamos de refactorizar esto
export type WeatherResponse = {
  timezone: string;
  current?: {
    temperature_2m: number;
    apparent_temperature: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
    time?: string;
  };
  daily?: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max?: number[];
    weathercode?: number[];
  };

  hourly?: {
    time: string[];
    temperature_2m: number[];
    weathercode?: number[];
    precipitation_probability?: number[];
  };

};

export type Nullable<T> = T | null;
