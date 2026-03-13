import { useEffect, useState } from "react";

interface HeaderProps {
  city: string | null;
  country: string | null;
}

const Header = ({ city, country }: HeaderProps) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const h = pad(time.getHours());
  const m = pad(time.getMinutes());
  const s = pad(time.getSeconds());

  const dateStr = time.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header
      className="relative z-10 w-full px-6 md:px-10 py-4 flex items-center justify-between"
      style={{
        background: "rgba(6,13,31,0.7)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Logo + Location */}
      <div className="flex flex-col gap-0.5">
        <span
          style={{
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(56,189,248,0.85)",
          }}
        >
          SkyCast
        </span>
        <div className="flex items-center gap-1.5">
          {/* Pin icon */}
          <svg width="11" height="13" viewBox="0 0 11 13" fill="none">
            <path
              d="M5.5 0C3.01 0 1 2.01 1 4.5c0 3.375 4.5 8.5 4.5 8.5s4.5-5.125 4.5-8.5C10 2.01 7.99 0 5.5 0zm0 6.125A1.625 1.625 0 1 1 5.5 2.875a1.625 1.625 0 0 1 0 3.25z"
              fill="rgba(251,146,60,0.85)"
            />
          </svg>
          <span
            style={{
              fontSize: "0.8rem",
              color: "rgba(255,255,255,0.5)",
              fontWeight: 400,
            }}
          >
            {city ?? "Detecting…"}
            {country ? `, ${country}` : ""}
          </span>
        </div>
      </div>

      {/* Date */}
      <div
        className="hidden md:block"
        style={{
          fontSize: "0.7rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.28)",
        }}
      >
        {dateStr}
      </div>

      {/* Clock */}
      <div
        className="flex items-baseline"
        style={{ fontWeight: 300, letterSpacing: "-0.02em" }}
      >
        <span style={{ fontSize: "1.9rem", color: "rgba(255,255,255,0.9)" }}>
          {h}
          <span style={{ color: "rgba(56,189,248,0.6)", margin: "0 1px" }}>
            :
          </span>
          {m}
        </span>
        <span
          style={{
            fontSize: "0.95rem",
            fontWeight: 500,
            color: "#38bdf8",
            marginLeft: "4px",
            minWidth: "1.6rem",
          }}
        >
          {s}
        </span>
      </div>
    </header>
  );
};

export default Header;
