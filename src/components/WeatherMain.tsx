interface WeatherMainProps {
  data: any;
  isSaved: boolean;
  onToggleSave: () => void;
}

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

// Circular arc for humidity
const HumidityArc = ({ value }: { value: number }) => {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const dash = (value / 100) * circ;
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      style={{ transform: "rotate(-90deg)" }}
    >
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth="5"
      />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="#38bdf8"
        strokeWidth="5"
        strokeDasharray={`${dash} ${circ - dash}`}
        strokeLinecap="round"
        style={{
          filter: "drop-shadow(0 0 4px rgba(56,189,248,0.6))",
          transition: "stroke-dasharray 0.8s ease",
        }}
      />
    </svg>
  );
};

// Wind direction arrow
const WindDir = ({ deg }: { deg: number }) => (
  <div
    style={{
      transform: `rotate(${deg}deg)`,
      display: "inline-block",
      fontSize: "1.1rem",
    }}
  >
    ↑
  </div>
);

interface StatProps {
  label: string;
  value: string;
  sub?: string;
  icon?: React.ReactNode;
  delay?: string;
}

const StatCard = ({ label, value, sub, icon, delay = "0s" }: StatProps) => (
  <div
    className="glass glass-hover flex flex-col gap-1.5 p-4 fade-up"
    style={{ animationDelay: delay }}
  >
    <div className="flex items-center justify-between">
      <span
        style={{
          fontSize: "0.65rem",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        {label}
      </span>
      {icon && <span style={{ fontSize: "0.9rem", opacity: 0.6 }}>{icon}</span>}
    </div>
    <span
      style={{
        fontSize: "1.25rem",
        fontWeight: 300,
        color: "rgba(255,255,255,0.9)",
      }}
    >
      {value}
    </span>
    {sub && (
      <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.3)" }}>
        {sub}
      </span>
    )}
  </div>
);

const WeatherMain = ({ data, isSaved, onToggleSave }: WeatherMainProps) => {
  if (!data) return null;

  const temp = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const tempMin = Math.round(data.main.temp_min);
  const tempMax = Math.round(data.main.temp_max);
  const desc = data.weather[0]?.description ?? "";
  const icon = data.weather[0]?.icon ?? "01d";
  const humidity = data.main.humidity;
  const windSpeed = data.wind.speed;
  const windDeg = data.wind.deg ?? 0;
  const pressure = data.main.pressure;
  const visibility = data.visibility
    ? (data.visibility / 1000).toFixed(1)
    : "—";
  const uvProxy = data.clouds?.all; // not real UV but clouds coverage as proxy
  const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString(
    "en-US",
    { hour: "2-digit", minute: "2-digit" },
  );
  const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="flex flex-col gap-5">
      {/* Hero row */}
      <div
        className="glass relative overflow-hidden fade-up"
        style={{
          padding: "2rem",
          background:
            "linear-gradient(135deg, rgba(56,189,248,0.08) 0%, rgba(99,102,241,0.06) 50%, rgba(251,146,60,0.06) 100%)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        {/* Decorative glow orb */}
        <div
          style={{
            position: "absolute",
            top: "-60px",
            right: "-60px",
            width: "200px",
            height: "200px",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.15) 0%, transparent 70%)",
            borderRadius: "50%",
            pointerEvents: "none",
          }}
        />

        <div className="flex items-start justify-between relative z-10">
          {/* Left: temp + desc */}
          <div className="flex flex-col gap-2">
            <div className="flex items-end gap-3">
              <span style={{ fontSize: "5.5rem", lineHeight: 1 }}>
                {ICON_MAP[icon] ?? "🌡️"}
              </span>
              <div>
                <div
                  style={{
                    fontSize: "5rem",
                    fontWeight: 200,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    color: "#fff",
                  }}
                >
                  {temp}
                  <span
                    style={{
                      fontSize: "2.5rem",
                      color: "rgba(56,189,248,0.7)",
                    }}
                  >
                    °C
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.45)",
                    textTransform: "capitalize",
                    marginTop: "4px",
                    letterSpacing: "0.04em",
                  }}
                >
                  {desc}
                </div>
              </div>
            </div>

            {/* Min/Max + Feels like */}
            <div className="flex items-center gap-4 mt-1">
              <span
                style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)" }}
              >
                Feels{" "}
                <span style={{ color: "rgba(255,255,255,0.65)" }}>
                  {feelsLike}°
                </span>
              </span>
              <span
                style={{
                  width: 1,
                  height: 12,
                  background: "rgba(255,255,255,0.15)",
                  display: "inline-block",
                }}
              />
              <span
                style={{ fontSize: "0.75rem", color: "rgba(56,189,248,0.7)" }}
              >
                ↑{tempMax}°
              </span>
              <span
                style={{ fontSize: "0.75rem", color: "rgba(251,146,60,0.7)" }}
              >
                ↓{tempMin}°
              </span>
            </div>
          </div>

          {/* Right: Humidity arc + Star */}
          <div className="flex flex-col items-end gap-3">
            {/* Star toggle */}
            <button
              onClick={onToggleSave}
              className={`star-btn ${isSaved ? "active" : ""}`}
              title={isSaved ? "Remove from favorites" : "Add to favorites"}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "1.5rem",
                color: isSaved ? "#fbbf24" : "rgba(255,255,255,0.25)",
                padding: "4px",
              }}
            >
              {isSaved ? "★" : "☆"}
            </button>

            {/* Humidity arc */}
            <div className="relative flex items-center justify-center">
              <HumidityArc value={humidity} />
              <div
                className="absolute flex flex-col items-center"
                style={{ gap: 0 }}
              >
                <span
                  style={{ fontSize: "1rem", fontWeight: 500, color: "#fff" }}
                >
                  {humidity}%
                </span>
                <span
                  style={{
                    fontSize: "0.55rem",
                    color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  hum
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <StatCard
          label="Wind"
          value={`${windSpeed} m/s`}
          icon={<WindDir deg={windDeg} />}
          sub={`${windDeg}° bearing`}
          delay="0.1s"
        />
        <StatCard
          label="Pressure"
          value={`${pressure}`}
          sub="hPa"
          icon="🌡️"
          delay="0.15s"
        />
        <StatCard
          label="Visibility"
          value={`${visibility} km`}
          icon="👁️"
          delay="0.2s"
        />
        <StatCard
          label="Cloud Cover"
          value={`${uvProxy}%`}
          icon="☁️"
          delay="0.25s"
        />
        <StatCard label="Sunrise" value={sunrise} icon="🌅" delay="0.3s" />
        <StatCard label="Sunset" value={sunset} icon="🌇" delay="0.35s" />
      </div>
    </div>
  );
};

export default WeatherMain;
