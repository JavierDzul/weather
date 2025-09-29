import { C_TO_F } from "../utils/units";
import { WMO_ICON } from "../utils/icons";
import { formatHour } from "../utils/format";

import { useWheelScrollX, useDragScroll } from "../hooks/useHorizontalScroll";

type Props = {
  unit: "C" | "F";
  hourly: {
    time: string[];
    temperature_2m: number[];
    weathercode?: number[];
    precipitation_probability?: number[];
  };
  hours?: number; 
};



export default function HourlyStrip({ unit, hourly, hours = 12 }: Props) {
  

  const wheelRef = useWheelScrollX<HTMLDivElement>();
  const dragRef  = useDragScroll<HTMLDivElement>();

  const seriesOk =
  hourly.time?.length &&
  hourly.temperature_2m?.length &&
  hourly.time.length === hourly.temperature_2m.length;

if (!seriesOk) return null;

  const now = Date.now();
  const startIdx = Math.max(
    0,
    hourly.time.findIndex((t) => new Date(t).getTime() >= now)
  );
  const endIdx = Math.min(hourly.time.length, startIdx + hours);

  const items = [];
  for (let i = startIdx; i < endIdx; i++) {
    const c = hourly.temperature_2m[i];
    const temp = unit === "C" ? c : C_TO_F(c);
    const code = hourly.weathercode?.[i] ?? 0;
    const pop = hourly.precipitation_probability?.[i];
    items.push({
      time: hourly.time[i],
      temp,
      icon: WMO_ICON(code),
      pop,
    });
  }

  if (!items.length) return null;

  return (
    <section aria-label="Next hours" className="wx-hourly">
      <h2 className="wx-hourly-title">Proximas Horas</h2>
        <div className="wx-fade-edges">
            <div className="wx-hourly-row wx-hourly-row" ref={(el) => { (wheelRef as any).current = el; (dragRef as any).current = el; }}>
            {items.map(({ time, temp, icon, pop }) => (
            <div key={time} className="wx-hour">
                <div className="wx-hour-time">{formatHour(time)}</div>
                <div className="wx-emoji">{icon}</div>
                <div className="wx-hour-temp">
                {Math.round(temp)}°
                </div>
                {typeof pop === "number" && (
                <div className="wx-hour-pop">POP {pop}%</div>
                )}
            </div>
            ))}
            </div>
        </div>   
    </section>
  );
}
