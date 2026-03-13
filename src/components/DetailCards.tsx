interface DetailCardsProps {
  data: any;
}

const Card = ({ icon, label, value, sub, children }: {
  icon: string; label: string; value: string; sub?: string; children?: React.ReactNode
}) => (
  <div className="glass-card" style={{ padding: "1.1rem 1.2rem", flex: 1, minWidth: 0 }}>
    <div style={{ fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase",
      color: "rgba(255,255,255,0.32)", marginBottom: 8, display: "flex", alignItems: "center", gap: 5 }}>
      <span>{icon}</span> {label}
    </div>
    <div style={{ fontSize: "1.4rem", fontWeight: 300, color: "#fff", lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.3)", marginTop: 4 }}>{sub}</div>}
    {children}
  </div>
);

// Wind compass
const WindCompass = ({ deg, speed }: { deg: number; speed: number }) => {
  const dirs = ["N","NE","E","SE","S","SW","W","NW"];
  const dir = dirs[Math.round(deg / 45) % 8];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
      <div style={{ position: "relative", width: 40, height: 40 }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.1)",
          background: "rgba(255,255,255,0.04)",
          position: "relative", display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          {/* Arrow */}
          <div style={{
            width: 2, height: 14, background: "linear-gradient(to bottom, #60a5fa, rgba(96,165,250,0.2))",
            borderRadius: 2, position: "absolute",
            transformOrigin: "bottom center",
            transform: `rotate(${deg}deg) translateY(-4px)`,
            bottom: "50%", left: "calc(50% - 1px)",
          }} />
          <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#60a5fa", position: "absolute" }} />
        </div>
      </div>
      <div>
        <div style={{ fontSize: "1rem", fontWeight: 600, color: "#fff" }}>{speed} m/s</div>
        <div style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.3)" }}>{dir} · {deg}°</div>
      </div>
    </div>
  );
};

// Sunrise/sunset progress
const SunProgress = ({ sunrise, sunset }: { sunrise: number; sunset: number }) => {
  const now = Date.now() / 1000;
  const total = sunset - sunrise;
  const elapsed = Math.min(Math.max(now - sunrise, 0), total);
  const pct = (elapsed / total) * 100;
  const fmt = (ts: number) => new Date(ts * 1000).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <div style={{ marginTop: 8 }}>
      {/* Arc progress bar */}
      <div style={{ position: "relative", height: 6, background: "rgba(255,255,255,0.08)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{
          width: `${pct}%`, height: "100%", borderRadius: 3,
          background: "linear-gradient(90deg, #fbbf24, #f97316)",
          boxShadow: "0 0 8px rgba(251,191,36,0.5)",
          transition: "width 0.8s ease"
        }} />
        {/* Sun dot */}
        <div style={{
          position: "absolute", top: "50%", left: `${Math.min(pct, 96)}%`,
          transform: "translate(-50%, -50%)",
          width: 10, height: 10, borderRadius: "50%",
          background: "#fbbf24", boxShadow: "0 0 6px rgba(251,191,36,0.8)"
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
        <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)" }}>🌅 {fmt(sunrise)}</span>
        <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)" }}>🌇 {fmt(sunset)}</span>
      </div>
    </div>
  );
};

import React from "react";

const DetailCards = ({ data }: DetailCardsProps) => {
  if (!data) return null;
  const vis = data.visibility ? (data.visibility / 1000).toFixed(1) : "—";
  const clouds = data.clouds?.all ?? 0;

  return (
    <div className="fu fu3" style={{ display: "flex", gap: 10 }}>
      {/* Wind */}
      <div className="glass-card" style={{ padding: "1.1rem 1.2rem", flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.32)", marginBottom: 6, display: "flex", alignItems: "center", gap: 5 }}>
          💨 Wind
        </div>
        <WindCompass deg={data.wind.deg ?? 0} speed={data.wind.speed} />
      </div>

      {/* Sun */}
      <div className="glass-card" style={{ padding: "1.1rem 1.2rem", flex: 1.4, minWidth: 0 }}>
        <div style={{ fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.32)", marginBottom: 6, display: "flex", alignItems: "center", gap: 5 }}>
          ☀️ Sun
        </div>
        <SunProgress sunrise={data.sys.sunrise} sunset={data.sys.sunset} />
      </div>

      {/* Visibility */}
      <Card icon="👁️" label="Visibility" value={`${vis}`} sub="kilometers" />

      {/* Cloud cover */}
      <Card icon="☁️" label="Cloud Cover" value={`${clouds}%`}>
        <div style={{ marginTop: 6, height: 4, background: "rgba(255,255,255,0.07)", borderRadius: 2 }}>
          <div style={{ width: `${clouds}%`, height: "100%", borderRadius: 2, background: "rgba(148,163,184,0.6)", transition: "width 0.6s" }} />
        </div>
      </Card>
    </div>
  );
};

export default DetailCards;
