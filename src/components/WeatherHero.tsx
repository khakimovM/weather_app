import WeatherIcon from "./WeatherIcon";

interface WeatherHeroProps {
  data: any;
  isSaved: boolean;
  onToggleSave: () => void;
}

const StatChip = ({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) => (
  <div className="stat-chip" style={{ flex: 1, minWidth: 0 }}>
    <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{icon}</span>
    <div style={{ minWidth: 0 }}>
      <div
        style={{
          fontSize: "0.6rem",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.5)",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: "0.95rem",
          fontWeight: 600,
          color: "#fff",
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </div>
    </div>
  </div>
);

const WeatherHero = ({ data, isSaved, onToggleSave }: WeatherHeroProps) => {
  if (!data) return null;

  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const desc = (data.weather[0]?.description ?? "").replace(
    /\b\w/g,
    (c: string) => c.toUpperCase(),
  );
  const icon = data.weather[0]?.icon ?? "01d";
  const humidity = data.main.humidity;
  const wind = data.wind.speed;
  const pressure = data.main.pressure;
  // const visibility = data.visibility
  //   ? (data.visibility / 1000).toFixed(0) + " km"
  //   : "—";

  return (
    <div className="hero-card fu" style={{ padding: "2rem 2rem 1.75rem" }}>
      {/* Top row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
        }}
      >
        {/* Left: temp + desc */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {/* Star */}
          <div style={{ marginBottom: 8 }}>
            <button
              className={`star-btn ${isSaved ? "starred" : ""}`}
              onClick={onToggleSave}
            >
              {isSaved ? "★" : "☆"}
            </button>
          </div>

          <div
            style={{
              fontSize: "5.5rem",
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
              textShadow: "0 2px 24px rgba(0,0,0,0.3)",
            }}
          >
            {temp}
            <span
              style={{
                fontSize: "2.8rem",
                fontWeight: 400,
                color: "rgba(255,255,255,0.6)",
              }}
            >
              °
            </span>
          </div>

          <div
            style={{
              fontSize: "1.35rem",
              fontWeight: 500,
              color: "rgba(255,255,255,0.85)",
              marginTop: 4,
            }}
          >
            {desc}
          </div>

          <div style={{ display: "flex", gap: 14, marginTop: 2 }}>
            <span
              style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)" }}
            >
              Feels like{" "}
              <span
                style={{ color: "rgba(255,255,255,0.75)", fontWeight: 600 }}
              >
                {feelsLike}°
              </span>
            </span>
            <span
              style={{
                width: 1,
                background: "rgba(255,255,255,0.2)",
                alignSelf: "stretch",
              }}
            />
            <span
              style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.45)" }}
            >
              H:{" "}
              <span style={{ color: "#93c5fd", fontWeight: 600 }}>
                {Math.round(data.main.temp_max)}°
              </span>
              {"  "}L:{" "}
              <span style={{ color: "#fca5a5", fontWeight: 600 }}>
                {Math.round(data.main.temp_min)}°
              </span>
            </span>
          </div>
        </div>

        {/* Right: animated icon */}
        <div style={{ flexShrink: 0, padding: "0.5rem 0.5rem 0 0" }}>
          <WeatherIcon code={icon} size={110} />
        </div>
      </div>

      {/* Stat chips */}
      <div
        style={{
          display: "flex",
          gap: 10,
          marginTop: "1.75rem",
          flexWrap: "wrap",
        }}
      >
        <StatChip icon="🌡️" label="Feels Like" value={`${feelsLike}°`} />
        <StatChip icon="💧" label="Humidity" value={`${humidity}%`} />
        <StatChip icon="💨" label="Wind" value={`${wind} m/s`} />
        <StatChip icon="🔵" label="Pressure" value={`${pressure} hPa`} />
      </div>
    </div>
  );
};

export default WeatherHero;
