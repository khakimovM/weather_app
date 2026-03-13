import WeatherIcon from "./WeatherIcon";

interface ForecastStripProps {
  data: any;
}

const ForecastStrip = ({ data }: ForecastStripProps) => {
  if (!data) return null;

  const grouped: Record<string, any[]> = {};
  data.list.forEach((item: any) => {
    const day = item.dt_txt.split(" ")[0];
    if (!grouped[day]) grouped[day] = [];
    grouped[day].push(item);
  });

  const days = Object.entries(grouped).slice(0, 5).map(([day, items], idx) => {
    const noon = items.find((i: any) => i.dt_txt.includes("12:00")) ?? items[Math.floor(items.length / 2)];
    const temps = items.map((i: any) => i.main.temp);
    const pops = items.map((i: any) => i.pop ?? 0);
    const rainChance = Math.round(Math.max(...pops) * 100);
    return {
      day,
      isToday: idx === 0,
      dayLabel: idx === 0 ? "Today" : new Date(day + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }),
      dateLabel: new Date(day + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      icon: noon.weather[0].icon,
      desc: noon.weather[0].description,
      min: Math.round(Math.min(...temps)),
      max: Math.round(Math.max(...temps)),
      rainChance,
    };
  });

  return (
    <div className="fu fu2" style={{ display: "flex", gap: 10 }}>
      {days.map((d) => (
        <div key={d.day} className={`forecast-card${d.isToday ? " today" : ""}`}>
          {/* Day */}
          <div style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase",
            color: d.isToday ? "#93c5fd" : "rgba(255,255,255,0.5)" }}>
            {d.dayLabel}
          </div>
          <div style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.28)" }}>
            {d.dateLabel}
          </div>

          {/* Icon */}
          <WeatherIcon code={d.icon} size={46} />

          {/* Desc */}
          <div style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.4)", textAlign: "center",
            textTransform: "capitalize", lineHeight: 1.3, minHeight: 28 }}>
            {d.desc}
          </div>

          {/* Temps */}
          <div style={{ display: "flex", gap: 6, alignItems: "baseline", marginTop: "auto" }}>
            <span style={{ fontSize: "1.1rem", fontWeight: 700, color: "#fff" }}>{d.max}°</span>
            <span style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.35)" }}>{d.min}°</span>
          </div>

          {/* Rain */}
          {d.rainChance > 0 && (
            <div style={{ fontSize: "0.62rem", color: "#60a5fa", display: "flex", alignItems: "center", gap: 3 }}>
              <span>💧</span>{d.rainChance}%
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ForecastStrip;
