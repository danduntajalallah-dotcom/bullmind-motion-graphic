import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene4CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
    from: 0.7,
    to: 1,
  });

  const btnOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const btnScale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.6 },
    from: 0.8,
    to: 1,
  });

  const contactOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const contactY = spring({
    frame: Math.max(0, frame - 35),
    fps,
    config: { damping: 20, stiffness: 150, mass: 0.7 },
    from: 20,
    to: 0,
  });

  // CTA button pulse
  const btnPulse = frame > 35
    ? interpolate(Math.sin(frame * 0.15), [-1, 1], [0.97, 1.04])
    : 1;

  // Orbiting dot around CTA button
  const orbitAngle = (frame / 90) * Math.PI * 2;
  const orbitX = Math.cos(orbitAngle) * 220;
  const orbitY = Math.sin(orbitAngle) * 30;
  const orbitOpacity = interpolate(frame, [30, 45], [0, 0.7], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 48,
      }}
    >
      {/* Main CTA text */}
      <div
        style={{
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            color: "#64748B",
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: 16,
          }}
        >
          Mulai Hari Ini
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            color: "#FFFFFF",
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          Konsultasi{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #F59E0B, #EAB308)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Gratis
          </span>
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            color: "#FFFFFF",
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          Sekarang
        </div>
      </div>

      {/* CTA Button */}
      <div style={{ position: "relative" }}>
        {/* Orbit dot */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#F59E0B",
            opacity: orbitOpacity,
            transform: `translate(calc(-50% + ${orbitX}px), calc(-50% + ${orbitY}px))`,
            boxShadow: "0 0 12px #F59E0B",
          }}
        />

        <div
          style={{
            opacity: btnOpacity,
            transform: `scale(${btnScale * btnPulse})`,
            background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
            borderRadius: 60,
            padding: "20px 60px",
            fontSize: 24,
            fontWeight: 700,
            color: "#FFFFFF",
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: "0.05em",
            boxShadow: "0 8px 40px #2563EB66, 0 0 80px #2563EB22",
            whiteSpace: "nowrap",
          }}
        >
          → Hubungi BullMind Sekarang
        </div>
      </div>

      {/* Contact info */}
      <div
        style={{
          opacity: contactOpacity,
          transform: `translateY(${contactY}px)`,
          display: "flex",
          gap: 48,
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 20,
            color: "#94A3B8",
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          <span style={{ color: "#3B82F6" }}>🌐</span>
          <span style={{ color: "#CBD5E1" }}>www.bullmind.id</span>
        </div>

        <div
          style={{
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#334155",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 20,
            color: "#94A3B8",
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          <span style={{ color: "#3B82F6" }}>📱</span>
          <span style={{ color: "#CBD5E1" }}>@bullmindconsultant</span>
        </div>
      </div>
    </div>
  );
};
