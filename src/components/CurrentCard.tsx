import { WMO_ICON } from "../utils/icons";

type Props = {
  temp: number;
  unit: "C" | "F";
  apparent: number;
  wind: number;
  humidity: number;
  weatherCode: number;
};

export default function CurrentCard({ temp, unit, apparent, wind, humidity, weatherCode }: Props) {
  return (
    <section className="wx-section" aria-label="Current conditions">
      <div className="wx-card wx-card-sky wx-now">
        <div>
          <div className="wx-meta">{new Date().toLocaleString()}</div>
          <div className="wx-temp">{temp.toFixed(1)}°{unit}</div>
          <div className="wx-meta">
            Sensación Térmica {apparent.toFixed(1)}°{unit} · Viento {wind} m/s · Humedad {humidity}%
          </div>
          <div className="wx-script" style={{ marginTop: 6 }}>
            {new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
          </div>
        </div>
        <div className="wx-emoji" aria-hidden>{WMO_ICON(weatherCode)}</div>
      </div>
    </section>
  );
}
