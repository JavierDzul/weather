import type { Place } from "../types/weather";

type Props = {
  value: string;
  onChange: (v: string) => void;
  matches: Place[];
  onPick: (p: Place) => void;
};

export default function SearchBox({ value, onChange, matches, onPick }: Props) {
  return (
    <div style={{ marginBottom: 16, position: "relative" }}>
      <input
        className="wx-search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar Localidad (e.g., Cancún, New York, Madrid)…"
        aria-label="Buscar Localidad"
      />
      {!!matches.length && (
        <ul className="wx-listbox">
          {matches.map((m, i) => (
            <li key={`${m.name}-${m.lat}-${m.lon}-${i}`} className="wx-listitem" onClick={() => onPick(m)}>
              <div style={{ fontWeight: 600 }}>{m.name}</div>
              <div style={{ fontSize: "0.85rem", color: "#6b7b93" }}>{m.admin}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
