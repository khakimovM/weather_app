import React from "react";

const Sk = ({
  w,
  h,
  r = 8,
  style,
}: {
  w: number | string;
  h: number;
  r?: number;
  style?: React.CSSProperties;
}) => (
  <div
    className="sk"
    style={{ width: w, height: h, borderRadius: r, flexShrink: 0, ...style }}
  />
);

export const HeroSkeleton = () => (
  <div className="hero-card fu" style={{ padding: "2rem", minHeight: 260 }}>
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Sk w={120} h={72} r={16} />
        <Sk w={160} h={22} r={8} />
        <Sk w={100} h={16} r={6} />
      </div>
      <Sk w={90} h={90} r={50} />
    </div>
    <div style={{ display: "flex", gap: 10, marginTop: 32 }}>
      {[1, 2, 3, 4].map((i) => (
        <Sk key={i} w="25%" h={64} r={14} />
      ))}
    </div>
  </div>
);

export const ForecastSkeleton = () => (
  <div style={{ display: "flex", gap: 10 }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <div
        key={i}
        className="glass-card"
        style={{
          flex: 1,
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Sk w={40} h={14} r={6} />
        <Sk w={44} h={44} r={22} />
        <Sk w={36} h={20} r={6} />
        <Sk w={55} h={12} r={4} />
      </div>
    ))}
  </div>
);

export const SidebarSkeleton = () => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      gap: 8,
      padding: "1.25rem",
    }}
  >
    <Sk w={100} h={14} r={6} style={{ marginBottom: 8 }} />
    <Sk w="100%" h={44} r={14} style={{ marginBottom: 8 }} />
    {[1, 2, 3].map((i) => (
      <div
        key={i}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0.7rem 0.9rem",
          borderRadius: 14,
          background: "rgba(255,255,255,0.04)",
        }}
      >
        <Sk w={80} h={14} r={6} />
        <Sk w={40} h={14} r={6} />
      </div>
    ))}
  </div>
);

export default Sk;
