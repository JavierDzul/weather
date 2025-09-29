type Props = { using: boolean; onClick: () => void };
export default function UseMyLocationButton({ using, onClick }: Props) {
  return (
    <button className="wx-ghost" onClick={onClick} disabled={using} title="Usar mi ubicación">
      {using ? "Geolocalizando…" : "Usar mi ubicación"}
    </button>
  );
}
