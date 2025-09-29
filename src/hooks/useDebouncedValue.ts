import { useEffect, useState } from "react";

export function useDebouncedValue<T>(value: T, delay = 350): T {
  const [v, setV] = useState<T>(value);
  useEffect(() => {
    const id = window.setTimeout(() => setV(value), delay);
    return () => window.clearTimeout(id);
  }, [value, delay]);
  return v;
}

/* TODO: Gil en teoría cuando pasemos a rtk query ya no será necesario para control de fetching, pero deberíamos confirmarlo */