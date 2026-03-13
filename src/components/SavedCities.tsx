import { useState } from "react";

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

interface SavedCitiesProps {
  cities: string[];
  activeCity: string | null;
  weatherMap: Record<string, any>;
  onSelect: (city: string) => void;
  onAdd: (city: string) => void;
  onRemove: (city: string) => void;
}

const SavedCities = ({
  cities,
  activeCity,
  weatherMap,
  onSelect,
  onAdd,
  onRemove,
}: SavedCitiesProps) => {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    const t = input.trim();
    if (t && !cities.map((c) => c.toLowerCase()).includes(t.toLowerCase())) {
      onAdd(t);
      setInput("");
    }
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      <div
        style={{
          fontSize: "0.65rem",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)",
        }}
      >
        Saved Cities
      </div>

      {/* Search input */}
      <div className="flex gap-2">
        <div
          className="flex-1 flex items-center gap-2 px-3 py-2.5"
          style={{
            minWidth: 0,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 14,
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2.5"
          >
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
          </svg>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            placeholder="Add city…"
            style={{
              background: "none",
              border: "none",
              outline: "none",
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.8)",
              width: "100%",
            }}
          />
        </div>
        <button
          onClick={handleAdd}
          style={{
            padding: "0.5rem 0.75rem",
            background: "rgba(56,189,248,0.15)",
            border: "1px solid rgba(56,189,248,0.25)",
            borderRadius: 14,
            color: "#38bdf8",
            cursor: "pointer",
            fontSize: "1rem",
            lineHeight: 1,
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(56,189,248,0.25)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(56,189,248,0.15)")
          }
        >
          +
        </button>
      </div>

      {/* City list */}
      <div className="flex flex-col gap-2 overflow-y-auto" style={{ flex: 1 }}>
        {cities.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "2rem 0",
              color: "rgba(255,255,255,0.2)",
              fontSize: "0.78rem",
            }}
          >
            No saved cities yet.
            <br />
            <span style={{ color: "rgba(56,189,248,0.5)" }}>
              Star a city to save it.
            </span>
          </div>
        )}

        {cities.map((city) => {
          const wd = weatherMap[city];
          const temp = wd ? Math.round(wd.main.temp) : null;
          const icon = wd?.weather?.[0]?.icon;
          const desc = wd?.weather?.[0]?.description;
          const isActive =
            city.toLowerCase() === (activeCity ?? "").toLowerCase();

          return (
            <div
              key={city}
              onClick={() => onSelect(city)}
              className="group relative"
              style={{
                padding: "0.75rem 1rem",
                background: isActive
                  ? "linear-gradient(135deg, rgba(56,189,248,0.12), rgba(99,102,241,0.08))"
                  : "rgba(255,255,255,0.04)",
                border: `1px solid ${isActive ? "rgba(56,189,248,0.3)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 16,
                cursor: "pointer",
                transition: "all 0.2s",
                overflow: "hidden",
                minWidth: 0,
              }}
              onMouseEnter={(e) => {
                if (!isActive)
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.07)";
              }}
              onMouseLeave={(e) => {
                if (!isActive)
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(255,255,255,0.04)";
              }}
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex flex-col gap-0.5"
                  style={{ minWidth: 0, flex: 1 }}
                >
                  <span
                    style={{
                      fontSize: "0.85rem",
                      fontWeight: 500,
                      color: isActive
                        ? "rgba(255,255,255,0.9)"
                        : "rgba(255,255,255,0.65)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {city}
                  </span>
                  {desc && (
                    <span
                      style={{
                        fontSize: "0.65rem",
                        color: "rgba(255,255,255,0.3)",
                        textTransform: "capitalize",
                      }}
                    >
                      {desc}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {icon && (
                    <span style={{ fontSize: "1.1rem" }}>
                      {ICON_MAP[icon] ?? ""}
                    </span>
                  )}
                  {temp !== null && (
                    <span
                      style={{
                        fontSize: "1rem",
                        fontWeight: 300,
                        color: "rgba(255,255,255,0.7)",
                      }}
                    >
                      {temp}°
                    </span>
                  )}
                  {/* Remove button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemove(city);
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.7rem",
                      color: "rgba(255,255,255,0.2)",
                      opacity: 0,
                      padding: "2px 4px",
                      transition: "color 0.2s, opacity 0.2s",
                    }}
                    className="group-hover:!opacity-100 hover:!text-red-400"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavedCities;
