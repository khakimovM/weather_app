interface WeatherIconProps {
  code: string; // e.g. "01d", "09n"
  size?: number;
}

const WeatherIcon = ({ code, size = 80 }: WeatherIconProps) => {
  const s = size;
  // const h = s / 2;

  // Clear day — animated sun
  if (code === "01d")
    return (
      <svg
        width={s}
        height={s}
        viewBox="0 0 80 80"
        fill="none"
        className="icon-sun"
      >
        <circle cx="40" cy="40" r="16" fill="#fbbf24" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <line
            key={i}
            x1={40 + 22 * Math.cos((deg * Math.PI) / 180)}
            y1={40 + 22 * Math.sin((deg * Math.PI) / 180)}
            x2={40 + 30 * Math.cos((deg * Math.PI) / 180)}
            y2={40 + 30 * Math.sin((deg * Math.PI) / 180)}
            stroke="#fde68a"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );

  // Clear night — moon
  if (code === "01n")
    return (
      <svg
        width={s}
        height={s}
        viewBox="0 0 80 80"
        fill="none"
        className="icon-cloud"
      >
        <path
          d="M48 18C36 18 26 28 26 40s10 22 22 22c4 0 8-1 11-3-12 0-22-10-22-22 0-8 4-15 11-19z"
          fill="#e2e8f0"
        />
        <circle cx="54" cy="22" r="2.5" fill="#fde68a" opacity=".8" />
        <circle cx="60" cy="30" r="1.5" fill="#fde68a" opacity=".5" />
      </svg>
    );

  // Partly cloudy
  if (code === "02d" || code === "02n")
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        {code === "02d" && (
          <circle cx="30" cy="34" r="10" fill="#fbbf24" className="icon-sun" />
        )}
        {code === "02n" && (
          <path
            d="M28 24C22 24 18 28 18 34s4 10 10 10c2 0 4-.5 5.5-1.5-6 0-10-4.5-10-10 0-3.5 2-7 5.5-8.5z"
            fill="#94a3b8"
          />
        )}
        <ellipse
          cx="46"
          cy="46"
          rx="18"
          ry="12"
          fill="white"
          fillOpacity=".85"
          className="icon-cloud"
        />
        <ellipse
          cx="34"
          cy="50"
          rx="12"
          ry="10"
          fill="white"
          fillOpacity=".85"
          className="icon-cloud"
          style={{ animationDelay: ".5s" }}
        />
      </svg>
    );

  // Cloudy / overcast
  if (["03d", "03n", "04d", "04n"].includes(code))
    return (
      <svg
        width={s}
        height={s}
        viewBox="0 0 80 80"
        fill="none"
        className="icon-cloud"
      >
        <ellipse
          cx="46"
          cy="38"
          rx="20"
          ry="14"
          fill="#94a3b8"
          fillOpacity=".9"
        />
        <ellipse
          cx="30"
          cy="44"
          rx="14"
          ry="11"
          fill="#cbd5e1"
          fillOpacity=".9"
        />
        <ellipse cx="50" cy="46" rx="16" ry="11" fill="#cbd5e1" />
      </svg>
    );

  // Rain / drizzle
  if (["09d", "09n", "10d", "10n"].includes(code))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <ellipse
          cx="40"
          cy="30"
          rx="20"
          ry="13"
          fill="#64748b"
          className="icon-cloud"
        />
        <ellipse
          cx="26"
          cy="36"
          rx="12"
          ry="10"
          fill="#475569"
          className="icon-cloud"
          style={{ animationDelay: ".3s" }}
        />
        {[
          [28, 52],
          [36, 56],
          [44, 52],
          [52, 56],
        ].map(([x, y], i) => (
          <line
            key={i}
            x1={x}
            y1={y - 5}
            x2={x - 3}
            y2={y + 5}
            stroke="#60a5fa"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="icon-rain"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </svg>
    );

  // Thunderstorm
  if (["11d", "11n"].includes(code))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <ellipse
          cx="40"
          cy="28"
          rx="22"
          ry="13"
          fill="#475569"
          className="icon-cloud"
        />
        <ellipse
          cx="26"
          cy="34"
          rx="12"
          ry="9"
          fill="#334155"
          className="icon-cloud"
          style={{ animationDelay: ".3s" }}
        />
        <path
          d="M38 44l-6 12h8l-4 10 12-16h-8l5-6z"
          fill="#fbbf24"
          className="icon-thunder"
        />
      </svg>
    );

  // Snow
  if (["13d", "13n"].includes(code))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <ellipse
          cx="40"
          cy="30"
          rx="20"
          ry="13"
          fill="#94a3b8"
          className="icon-cloud"
        />
        {[
          [28, 52],
          [36, 56],
          [44, 52],
          [52, 56],
        ].map(([x, y], i) => (
          <text
            key={i}
            x={x - 5}
            y={y}
            fontSize="10"
            fill="#bfdbfe"
            className="icon-snow"
            style={{ animationDelay: `${i * 0.25}s` }}
          >
            ❄
          </text>
        ))}
      </svg>
    );

  // Mist / fog
  if (["50d", "50n"].includes(code))
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        {[28, 36, 44, 52].map((y, i) => (
          <line
            key={i}
            x1={18}
            y1={y}
            x2={62}
            y2={y}
            stroke="#94a3b8"
            strokeWidth="3"
            strokeLinecap="round"
            opacity={0.5 + i * 0.12}
            className="icon-fog"
            style={{ animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </svg>
    );

  return <span style={{ fontSize: s * 0.7 }}> 🌡️</span>;
};

export default WeatherIcon;
