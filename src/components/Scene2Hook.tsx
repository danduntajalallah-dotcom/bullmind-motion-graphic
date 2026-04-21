import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface WordProps {
  word: string;
  startFrame: number;
  isAccent?: boolean;
  size?: number;
}

const AnimatedWord: React.FC<WordProps> = ({ word, startFrame, isAccent, size = 80 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;

  const opacity = interpolate(localFrame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const y = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.6 },
    from: 40,
    to: 0,
  });

  return (
    <span
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: "inline-block",
        color: isAccent ? "#F59E0B" : "#FFFFFF",
        fontSize: size,
        fontWeight: 900,
        fontFamily: "system-ui, -apple-system, sans-serif",
        letterSpacing: "-0.02em",
        lineHeight: 1.1,
        marginRight: "0.25em",
        textShadow: isAccent
          ? "0 0 40px #F59E0B88"
          : "0 0 30px #2563EB44",
      }}
    >
      {word}
    </span>
  );
};

const HOOK_WORDS = [
  { word: "Masih", accent: false },
  { word: "FOMO?", accent: true },
];

const SUB_WORDS = [
  "Beli",
  "karena",
  "ikut-ikutan",
  "—",
  "lalu",
  "nyesel?",
];

export const Scene2Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subOpacity = interpolate(frame, [25, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subY = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 20, stiffness: 150, mass: 0.7 },
    from: 30,
    to: 0,
  });

  // Flicker effect on "FOMO?"
  const flicker = interpolate(
    Math.sin(frame * 1.8) * Math.cos(frame * 0.7),
    [-1, 1],
    [0.85, 1]
  );

  // Red warning stripe that pulses
  const warningOpacity = interpolate(
    Math.sin(frame * 0.25),
    [-1, 1],
    [0.3, 0.7]
  );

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
        padding: "0 160px",
      }}
    >
      {/* Warning badge */}
      <div
        style={{
          opacity: warningOpacity,
          background: "linear-gradient(90deg, transparent, #EF444422, transparent)",
          border: "1px solid #EF444444",
          borderRadius: 4,
          padding: "6px 24px",
          fontSize: 18,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 700,
          letterSpacing: "0.4em",
          color: "#EF4444",
          textTransform: "uppercase",
        }}
      >
        PERINGATAN INVESTOR
      </div>

      {/* Main hook line */}
      <div style={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", justifyContent: "center" }}>
        {HOOK_WORDS.map((w, i) => (
          <AnimatedWord
            key={i}
            word={w.word}
            startFrame={i * 6}
            isAccent={w.accent}
            size={104}
          />
        ))}
      </div>

      {/* Sub line */}
      <div
        style={{
          opacity: subOpacity,
          transform: `translateY(${subY}px)`,
          fontSize: 36,
          fontWeight: 400,
          color: "#94A3B8",
          fontFamily: "system-ui, -apple-system, sans-serif",
          textAlign: "center",
          letterSpacing: "0.01em",
          lineHeight: 1.5,
        }}
      >
        Beli karena ikut-ikutan — lalu nyesel?
      </div>

      {/* Horizontal divider line */}
      <div
        style={{
          width: interpolate(frame, [30, 60], [0, 400], { extrapolateRight: "clamp" }),
          height: 2,
          background: "linear-gradient(90deg, transparent, #2563EB, transparent)",
          borderRadius: 2,
        }}
      />
    </div>
  );
};
