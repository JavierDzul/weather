import UnitToggle from "./UnitToggle.tsx";
import UseMyLocationButton from "./UseMyLocationButton.tsx";

type Props = {
  usingGeo: boolean;
  onUseLocation: () => void;
  unit: "C" | "F";
  onChangeUnit: (u: "C" | "F") => void;
};

export default function Header({ usingGeo, onUseLocation, unit, onChangeUnit }: Props) {
  return (

    
    
        
          <header className="wx-header">
            <h1 className="wx-title">Clima</h1>
            <div style={{ display: "flex", gap: 12 }}>
              <UseMyLocationButton using={usingGeo} onClick={onUseLocation} />
              <UnitToggle unit={unit} onChange={onChangeUnit} />
            </div>
          </header>
        

    
  );
}
