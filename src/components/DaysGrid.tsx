import DayCard from "./DayCard";
import { formatDay } from "../utils/format";
import { C_TO_F } from "../utils/units";
import { WMO_ICON } from "../utils/icons";

type Props = {
  unit: "C" | "F";
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max?: number[];
    weathercode?: number[];
  };
};

export default function DaysGrid({ unit, daily }: Props) {
  return (
    <section aria-label="7-day forecast">
      <h2 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: 12 }}>Siguiente 7 días</h2>
      <div className="wx-days-grid">
        {daily.time.map((t, i) => {
          const cMax = daily.temperature_2m_max[i];
          const cMin = daily.temperature_2m_min[i];
          const max = unit === "C" ? cMax : C_TO_F(cMax);
          const min = unit === "C" ? cMin : C_TO_F(cMin);
          const pop = daily.precipitation_probability_max?.[i] ?? null;
          const icon = WMO_ICON(daily.weathercode?.[i] ?? 0);
          return (
            <DayCard
              key={t}
              date={formatDay(t)}
              icon={icon}
              max={max}
              min={min}
              pop={pop}
            />
          );
        })}
      </div>
    </section>
  );
}
