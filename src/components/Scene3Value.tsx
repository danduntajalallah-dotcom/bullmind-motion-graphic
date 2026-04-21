import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface FeatureCardProps {
  icon: string;
  title: string;
  desc: string;
  startFrame: number;
  index: number;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  desc,
  startFrame,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;

  const opacity = interpolate(localFrame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const x = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 160, mass: 0.7 },
    from: -60,
    to: 0,
  });

  // Card glow pulse
  const glowIntensity = interpolate(
    Math.sin((frame - startFrame - 15) * 0.08),
    [-1, 1],
    [0.3, 0.7]
  );
  const glowOpacity = localFrame > 15 ? glowIntensity : 0;

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${x}px)`,
        display: "flex",
        alignItems: "flex-start",
        gap: 24,
        padding: "28px 36px",
        borderRadius: 16,
        background: "linear-gradient(135deg, #0F1E3D 0%, #0A1628 100%)",
        border: `1px solid rgba(37, 99, 235, ${glowOpacity})`,
        boxShadow: `0 0 30px rgba(37, 99, 235, ${glowOpacity * 0.3})`,
        width: 680,
      }}
    >
      {/* Icon box */}
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: 12,
          background: "linear-gradient(135deg, #1D4ED8, #2563EB)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          flexShrink: 0,
          boxShadow: "0 4px 20px #2563EB55",
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#FFFFFF",
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 16,
            fontWeight: 400,
            color: "#94A3B8",
            fontFamily: "system-ui, -apple-system, sans-serif",
            lineHeight: 1.5,
          }}
        >
          {desc}
        </div>
      </div>
    </div>
  );
};

const FEATURES = [
  {
    icon: "🧠",
    title: "Analisis AI Real-Time",
    desc: "Sinyal pasar diproses otomatis — tanpa emosi, tanpa asumsi.",
  },
  {
    icon: "🛡️",
    title: "Proteksi Anti-FOMO",
    desc: "Keputusan berbasis data, bukan hype sosial media.",
  },
  {
    icon: "📊",
    title: "Portofolio Terkelola",
    desc: "Diversifikasi cerdas sesuai profil risiko Anda secara personal.",
  },
];

export const Scene3Value: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headlineOpacity = interpolate(frame, [0, 14], [0, 1], {
    extrapolateRight: "clamp",
  });

  const headlineY = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.6 },
    from: -30,
    to: 0,
  });

  // Subtle floating on cards container
  const floatY = interpolate(Math.sin(frame * 0.04), [-1, 1], [-4, 4]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        padding: "0 80px",
      }}
    >
      {/* Headline */}
      <div
        style={{
          opacity: headlineOpacity,
          transform: `translateY(${headlineY}px)`,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: "#FFFFFF",
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
          }}
        >
          Investasi Cerdas,{" "}
          <span
            style={{
              color: "#F59E0B",
              textShadow: "0 0 40px #F59E0B66",
            }}
          >
            Tanpa Drama.
          </span>
        </div>
        <div
          style={{
            fontSize: 20,
            color: "#64748B",
            fontFamily: "system-ui, -apple-system, sans-serif",
            marginTop: 8,
            letterSpacing: "0.02em",
          }}
        >
          BullMind melindungi modal Anda dari keputusan impulsif.
        </div>
      </div>

      {/* Feature cards */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          transform: `translateY(${floatY}px)`,
        }}
      >
        {FEATURES.map((f, i) => (
          <FeatureCard
            key={i}
            icon={f.icon}
            title={f.title}
            desc={f.desc}
            startFrame={14 + i * 18}
            index={i}
          />
        ))}
      </div>
    </div>
  );
};
