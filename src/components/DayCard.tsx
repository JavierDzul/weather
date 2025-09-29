type Props = {
  date: string;
  icon: string;
  max: number;
  min: number;
  pop?: number | null;
};
export default function DayCard({ date, icon, max, min, pop }: Props) {
  return (
    <div className="wx-day">
      <div className="wx-day-date">{date}</div>
      <div className="wx-emoji" style={{ margin: "6px 0" }}>{icon}</div>
      <div className="wx-day-temp">{Math.round(max)}° / {Math.round(min)}°</div>
      {pop != null && <div className="wx-day-pop">Precipitación {pop}%</div>}
    </div>
  );
}
