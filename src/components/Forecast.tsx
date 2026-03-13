const ICON_MAP: Record<string, string> = {
  "01d": "☀️",
  "01n": "🌙",
  "02d": "🌤️",
  "02n": "🌤️",
  "03d": "☁️",
  "03n": "☁️",
  "04d": "☁️",
  "04n": "☁️",
  "09d": "🌧️",
  "09n": "🌧️",
  "10d": "🌦️",
  "10n": "🌦️",
  "11d": "⛈️",
  "11n": "⛈️",
  "13d": "❄️",
  "13n": "❄️",
  "50d": "🌫️",
  "50n": "🌫️",
};

interface ForecastProps {
  data: any;
}

const TempBar = ({
  min,
  max,
  absMin,
  absMax,
}: {
  min: number;
  max: number;
  absMin: number;
  absMax: number;
}) => {
  const range = absMax - absMin || 1;
  const left = ((min - absMin) / range) * 100;
  const width = Math.max(((max - min) / range) * 100, 8);
  return (
    <div
      className="flex-1 relative mx-2"
      style={{
        height: 4,
        background: "rgba(255,255,255,0.07)",
        borderRadius: 999,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: `${left}%`,
          width: `${width}%`,
          height: "100%",
          borderRadius: 999,
          background: "linear-gradient(90deg, #38bdf8, #fb923c)",
          boxShadow: "0 0 6px rgba(56,189,248,0.4)",
          transition: "width 0.6s ease",
        }}
      />
    </div>
  );
};

const Forecast = ({ data }: ForecastProps) => {
  if (!data) return null;

  const grouped: Record<string, any[]> = {};
  data.list.forEach((item: any) => {
    const day = item.dt_txt.split(" ")[0];
    if (!grouped[day]) grouped[day] = [];
    grouped[day].push(item);
  });

  const days = Object.entries(grouped)
    .slice(0, 5)
    .map(([day, items]) => {
      const noon =
        items.find((i: any) => i.dt_txt.includes("12:00")) ??
        items[Math.floor(items.length / 2)];
      const temps = items.map((i: any) => i.main.temp);
      const rains = items.map((i: any) => i.pop ?? 0);
      const avgRain = Math.round(
        (rains.reduce((a, b) => a + b, 0) / rains.length) * 100,
      );
      return {
        day,
        label: new Date(day + "T12:00:00").toLocaleDateString("en-US", {
          weekday: "short",
        }),
        fullLabel: new Date(day + "T12:00:00").toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        icon: noon.weather[0].icon,
        desc: noon.weather[0].description,
        min: Math.round(Math.min(...temps)),
        max: Math.round(Math.max(...temps)),
        rain: avgRain,
      };
    });

  const absMin = Math.min(...days.map((d) => d.min));
  const absMax = Math.max(...days.map((d) => d.max));

  return (
    <div className="flex flex-col gap-3 fade-up fade-up-3">
      <div
        style={{
          fontSize: "0.65rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)",
          marginBottom: "4px",
        }}
      >
        5-Day Forecast
      </div>

      {days.map((d, i) => (
        <div
          key={d.day}
          className="glass glass-hover flex items-center gap-3 px-4 py-3"
          style={{ animationDelay: `${i * 0.05 + 0.1}s` }}
        >
          {/* Day */}
          <div style={{ width: 44, flexShrink: 0 }}>
            <div
              style={{
                fontSize: "0.82rem",
                fontWeight: 500,
                color: "rgba(255,255,255,0.75)",
              }}
            >
              {d.label}
            </div>
            <div
              style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.3)" }}
            >
              {d.fullLabel}
            </div>
          </div>

          {/* Icon */}
          <span
            style={{
              fontSize: "1.35rem",
              width: 32,
              textAlign: "center",
              flexShrink: 0,
            }}
          >
            {ICON_MAP[d.icon] ?? "🌡️"}
          </span>

          {/* Rain chance */}
          <div
            className="hidden sm:flex items-center gap-1"
            style={{ width: 44, flexShrink: 0 }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: d.rain > 30 ? "#38bdf8" : "rgba(255,255,255,0.2)",
              }}
            >
              💧 {d.rain}%
            </span>
          </div>

          {/* Bar */}
          <TempBar min={d.min} max={d.max} absMin={absMin} absMax={absMax} />

          {/* Temps */}
          <span
            style={{
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.35)",
              width: 28,
              textAlign: "right",
              flexShrink: 0,
            }}
          >
            {d.min}°
          </span>
          <span
            style={{
              fontSize: "0.85rem",
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
              width: 28,
              textAlign: "right",
              flexShrink: 0,
            }}
          >
            {d.max}°
          </span>
        </div>
      ))}
    </div>
  );
};

export default Forecast;
