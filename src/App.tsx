import { useEffect, useState } from "react";
import axios from "axios";
import useWeatherDaily from "./hooks/UseWeather";

import {
  HeroSkeleton,
  ForecastSkeleton,
  SidebarSkeleton,
} from "./components/Skeletons";
import "./styles/weather.css";
import useWeatherForecast from "./hooks/useWeatherForecast";
import WeatherHero from "./components/WeatherHero";
import ForecastStrip from "./components/ForecastStrip";
import DetailCards from "./components/DetailCards";
import Favorites from "./components/Favorites";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const fetchCityWeather = async (city: string) => {
  const res = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather",
    {
      params: { q: city, appid: API_KEY, units: "metric" },
    },
  );
  return res.data;
};

export default function App() {
  const [city, setCity] = useState<string | null>(null);
  const [country, setCountry] = useState<string | null>(null);
  const [locationLoading, setLocationLoading] = useState(true);
  const [searchVal, setSearchVal] = useState("");
  const [time, setTime] = useState(new Date());

  const [savedCities, setSavedCities] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("wc_saved") ?? "[]");
    } catch {
      return [];
    }
  });
  const [savedWeather, setSavedWeather] = useState<Record<string, any>>({});

  // Clock
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Location
  useEffect(() => {
    axios
      .get("https://ipapi.co/json/")
      .then((r) => {
        setCity(r.data.city ?? "Tashkent");
        setCountry(r.data.country_name ?? null);
      })
      .catch(() => setCity("Tashkent"))
      .finally(() => setLocationLoading(false));
  }, []);

  // Persist
  useEffect(() => {
    localStorage.setItem("wc_saved", JSON.stringify(savedCities));
  }, [savedCities]);

  // Saved cities weather
  useEffect(() => {
    if (!savedCities.length) return;
    Promise.all(
      savedCities.map(async (c) => {
        try {
          return [c, await fetchCityWeather(c)] as const;
        } catch {
          return null;
        }
      }),
    ).then((results) => {
      const map: Record<string, any> = {};
      results.forEach((r) => r && (map[r[0]] = r[1]));
      setSavedWeather(map);
    });
  }, [savedCities]);

  const { data, isLoading, isError, error } = useWeatherDaily(city);
  const { data: forecastData, isLoading: forecastLoading } =
    useWeatherForecast(city);

  const isPageLoading = locationLoading || isLoading;
  const isSaved = savedCities.some(
    (c) => c.toLowerCase() === (city ?? "").toLowerCase(),
  );

  const handleToggleSave = () => {
    if (!city) return;
    isSaved
      ? setSavedCities((p) =>
          p.filter((c) => c.toLowerCase() !== city.toLowerCase()),
        )
      : setSavedCities((p) => [...p, city]);
  };

  const handleSearch = (v: string) => {
    const t = v.trim();
    if (t) {
      setCity(t);
      setSearchVal("");
    }
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const timeStr = `${pad(time.getHours())}:${pad(time.getMinutes())}:${pad(time.getSeconds())}`;
  const dateStr = time
    .toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
    .toUpperCase();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* ── TOP BAR ── */}
      <div
        className="glass"
        style={{
          margin: "12px 12px 0",
          borderRadius: 18,
          padding: "0.75rem 1.25rem",
          display: "flex",
          alignItems: "center",
          gap: 16,
          flexShrink: 0,
        }}
      >
        {/* Location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "rgba(96,165,250,0.15)",
              border: "1px solid rgba(96,165,250,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1rem",
            }}
          >
            📍
          </div>
          <div>
            <div
              style={{
                fontSize: "0.92rem",
                fontWeight: 700,
                color: "#fff",
                lineHeight: 1.2,
              }}
            >
              {city ?? "Detecting…"}
            </div>
            <div
              style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)" }}
            >
              {country ?? "Current Location"}
            </div>
          </div>
        </div>

        {/* Search bar — center */}
        <div
          style={{
            flex: 1,
            maxWidth: 480,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0.5rem 1rem",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: 12,
            margin: "0 auto",
          }}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2.5"
          >
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
          </svg>
          <input
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch(searchVal)}
            placeholder="Search city (e.g. London)…"
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              fontSize: "0.82rem",
              color: "rgba(255,255,255,0.82)",
            }}
          />
          {searchVal && (
            <button
              onClick={() => handleSearch(searchVal)}
              style={{
                background: "rgba(96,165,250,0.2)",
                border: "1px solid rgba(96,165,250,0.3)",
                borderRadius: 7,
                padding: "2px 9px",
                color: "#60a5fa",
                cursor: "pointer",
                fontSize: "0.72rem",
                fontWeight: 600,
                transition: "background 0.2s",
              }}
            >
              Go
            </button>
          )}
        </div>

        {/* Clock */}
        <div style={{ flexShrink: 0, textAlign: "right" }}>
          <div
            style={{
              fontSize: "1.55rem",
              fontWeight: 300,
              letterSpacing: "0.05em",
              color: "#fff",
              lineHeight: 1,
              fontFamily: "'Syne', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 1 }}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="2"
                style={{ marginRight: 4 }}
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {timeStr}
            </span>
          </div>
          <div
            style={{
              fontSize: "0.62rem",
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "0.1em",
              marginTop: 2,
            }}
          >
            {dateStr}
          </div>
        </div>
      </div>

      {/* ── BODY ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          gap: 0,
          overflow: "hidden",
          padding: "10px 12px 12px",
        }}
      >
        {/* Main content — scrollable */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            overflowY: "auto",
            overflowX: "hidden",
            minWidth: 0,
            paddingRight: 4,
          }}
        >
          {/* Error */}
          {isError && (
            <div
              className="glass"
              style={{
                padding: "0.75rem 1rem",
                borderRadius: 14,
                borderColor: "rgba(239,68,68,0.3)",
                background: "rgba(239,68,68,0.07)",
                fontSize: "0.8rem",
                color: "#fca5a5",
                flexShrink: 0,
              }}
            >
              ⚠ City not found — {(error as Error).message}
            </div>
          )}

          {/* Hero card */}
          <div style={{ flexShrink: 0 }}>
            {isPageLoading ? (
              <HeroSkeleton />
            ) : (
              <WeatherHero
                data={data}
                isSaved={isSaved}
                onToggleSave={handleToggleSave}
              />
            )}
          </div>

          {/* Forecast strip */}
          <div style={{ flexShrink: 0 }}>
            {forecastLoading ? (
              <ForecastSkeleton />
            ) : (
              <ForecastStrip data={forecastData} />
            )}
          </div>

          {/* Detail cards */}
          {!isPageLoading && data && (
            <div style={{ flexShrink: 0, paddingBottom: 4 }}>
              <DetailCards data={data} />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="sidebar" style={{ marginLeft: 10, borderRadius: 18 }}>
          {isPageLoading ? (
            <SidebarSkeleton />
          ) : (
            <Favorites
              cities={savedCities}
              activeCity={city}
              weatherMap={savedWeather}
              onSelect={(c) => setCity(c)}
              onAdd={(c) => setSavedCities((p) => [...p, c])}
              onRemove={(c) =>
                setSavedCities((p) =>
                  p.filter((x) => x.toLowerCase() !== c.toLowerCase()),
                )
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
