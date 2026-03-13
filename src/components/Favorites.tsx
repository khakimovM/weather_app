import { useState } from "react";
import WeatherIcon from "./WeatherIcon";

interface FavoritesProps {
  cities: string[];
  activeCity: string | null;
  weatherMap: Record<string, any>;
  onSelect: (city: string) => void;
  onAdd: (city: string) => void;
  onRemove: (city: string) => void;
}

const Favorites = ({
  cities,
  activeCity,
  weatherMap,
  onSelect,
  onAdd,
  onRemove,
}: FavoritesProps) => {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    const t = input.trim();
    if (t && !cities.map((c) => c.toLowerCase()).includes(t.toLowerCase())) {
      onAdd(t);
      setInput("");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        padding: "1.5rem 1.25rem",
        gap: "1rem",
        overflow: "hidden",
      }}
    >
      {/* Title */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ color: "#fbbf24", fontSize: "0.9rem" }}>★</span>
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          Favorites
        </span>
      </div>

      {/* Search input */}
      <div style={{ display: "flex", gap: 6 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0.55rem 0.85rem",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 12,
            minWidth: 0,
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
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              fontSize: "0.78rem",
              color: "rgba(255,255,255,0.8)",
              minWidth: 0,
            }}
          />
        </div>
        <button
          onClick={handleAdd}
          style={{
            width: 34,
            height: 34,
            flexShrink: 0,
            borderRadius: 10,
            background: "rgba(96,165,250,0.15)",
            border: "1px solid rgba(96,165,250,0.25)",
            color: "#60a5fa",
            cursor: "pointer",
            fontSize: "1.1rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(96,165,250,0.28)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(96,165,250,0.15)")
          }
        >
          +
        </button>
      </div>

      {/* City list */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          overflowX: "hidden",
          display: "flex",
          flexDirection: "column",
          gap: 5,
        }}
      >
        {cities.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "2rem 0.5rem",
              color: "rgba(255,255,255,0.2)",
              fontSize: "0.75rem",
              lineHeight: 1.7,
            }}
          >
            No favorites yet.
            <br />
            <span style={{ color: "rgba(96,165,250,0.45)" }}>
              Click ☆ on any city to save it.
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
              className={`fav-city${isActive ? " active" : ""}`}
              onClick={() => onSelect(city)}
            >
              {/* Icon small */}
              {icon && (
                <div style={{ flexShrink: 0 }}>
                  <WeatherIcon code={icon} size={28} />
                </div>
              )}

              {/* Name + desc */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: isActive ? "#fff" : "rgba(255,255,255,0.65)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {city}
                </div>
                {desc && (
                  <div
                    style={{
                      fontSize: "0.62rem",
                      color: "rgba(255,255,255,0.28)",
                      textTransform: "capitalize",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {desc}
                  </div>
                )}
              </div>

              {/* Temp */}
              {temp !== null && (
                <span
                  style={{
                    fontSize: "1rem",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.7)",
                    flexShrink: 0,
                  }}
                >
                  {temp}°
                </span>
              )}

              {/* Remove */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRemove(city);
                }}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(255,255,255,0.18)",
                  fontSize: "0.7rem",
                  padding: "2px 3px",
                  flexShrink: 0,
                  transition: "color 0.2s",
                  lineHeight: 1,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f87171")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "rgba(255,255,255,0.18)")
                }
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
      {/* Footer */}
      <div
        style={{
          flexShrink: 0,
          paddingTop: "0.75rem",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontSize: "0.6rem",
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.08em",
          }}
        >
          Generated by{" "}
          <span style={{ color: "rgba(96,165,250,0.55)", fontWeight: 600 }}>
            CodeWithAziz
          </span>
        </span>
      </div>
    </div>
  );
};

export default Favorites;
