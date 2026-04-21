import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BullLogo } from "./BullLogo";

export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const totalDuration = fps * 5; // 5 seconds

  const fadeOut = interpolate(
    frame,
    [totalDuration - 30, totalDuration],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const taglineOpacity = interpolate(frame, [20, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineY = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 22, stiffness: 140, mass: 0.8 },
    from: 20,
    to: 0,
  });

  const lineWidth = interpolate(frame, [28, 55], [0, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineOpacity = taglineOpacity;

  // Tagline letter shimmer
  const shimmerPos = interpolate(frame, [30, 80], [-100, 200], {
    extrapolateLeft: "clamp",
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
        gap: 32,
        opacity: fadeOut,
      }}
    >
      <BullLogo startFrame={0} size={200} showText={true} />

      {/* Divider line */}
      <div
        style={{
          width: lineWidth,
          height: 1,
          background: "linear-gradient(90deg, transparent, #2563EB80, transparent)",
          opacity: lineOpacity,
        }}
      />

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 300,
            color: "#94A3B8",
            fontFamily: "system-ui, -apple-system, sans-serif",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            textAlign: "center",
          }}
        >
          <span style={{ color: "#3B82F6", fontWeight: 600 }}>"</span>
          Investasi Cerdas, Tanpa Drama.
          <span style={{ color: "#3B82F6", fontWeight: 600 }}>"</span>
        </div>

        {/* Shimmer overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `linear-gradient(90deg, transparent ${shimmerPos - 20}%, rgba(255,255,255,0.15) ${shimmerPos}%, transparent ${shimmerPos + 20}%)`,
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Subtle AI badge */}
      <div
        style={{
          opacity: interpolate(frame, [45, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * fadeOut,
          fontSize: 14,
          fontWeight: 600,
          color: "#1E40AF",
          fontFamily: "system-ui, -apple-system, sans-serif",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          border: "1px solid #1E40AF44",
          borderRadius: 4,
          padding: "6px 20px",
        }}
      >
        Powered by AI · Est. 2025
      </div>
    </div>
  );
};
