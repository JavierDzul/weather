type Props = { 
  unit: "C" | "F"; 
  onChange: (u: "C" | "F") => void 
};

export default function UnitToggle({ unit, onChange }: Props) {
  return (
    <div className="wx-seg">
      {(["C", "F"] as const).map((u) => (
        <button
          key={u}
          className="wx-seg-btn"
          aria-pressed={unit === u}
          onClick={() => onChange(u)}
        >
          °{u}
        </button>
      ))}
    </div>
  );
}
