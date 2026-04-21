import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const NUM_PARTICLES = 30;

const particles = Array.from({ length: NUM_PARTICLES }, (_, i) => ({
  id: i,
  x: Math.random() * 1920,
  y: Math.random() * 1080,
  size: Math.random() * 3 + 1,
  speed: Math.random() * 0.4 + 0.1,
  opacity: Math.random() * 0.5 + 0.1,
  drift: (Math.random() - 0.5) * 0.3,
}));

const HEX_POSITIONS = [
  { cx: 120, cy: 150, r: 60 },
  { cx: 1800, cy: 900, r: 80 },
  { cx: 960, cy: 50, r: 45 },
  { cx: 1750, cy: 200, r: 55 },
  { cx: 80, cy: 920, r: 70 },
];

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 180) * (60 * i - 30);
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(" ");
}

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gradientShift = interpolate(frame, [0, fps * 25], [0, 40], {
    extrapolateRight: "clamp",
  });

  return (
    <svg
      width="1920"
      height="1080"
      style={{ position: "absolute", top: 0, left: 0 }}
    >
      <defs>
        <linearGradient
          id="bgGrad"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
          gradientTransform={`translate(${gradientShift * 0.5}%, ${gradientShift * 0.3}%)`}
        >
          <stop offset="0%" stopColor="#050D1F" />
          <stop offset="50%" stopColor="#0A1628" />
          <stop offset="100%" stopColor="#091020" />
        </linearGradient>
        <radialGradient id="glowCenter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#050D1F" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="glowRight" cx="80%" cy="30%" r="40%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#050D1F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1920" height="1080" fill="url(#bgGrad)" />
      <rect width="1920" height="1080" fill="url(#glowCenter)" />
      <rect width="1920" height="1080" fill="url(#glowRight)" />

      {/* Grid lines */}
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={`v${i}`}
          x1={i * 160}
          y1={0}
          x2={i * 160}
          y2={1080}
          stroke="#1E40AF"
          strokeWidth="0.4"
          strokeOpacity={0.12}
        />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <line
          key={`h${i}`}
          x1={0}
          y1={i * 180}
          x2={1920}
          y2={i * 180}
          stroke="#1E40AF"
          strokeWidth="0.4"
          strokeOpacity={0.12}
        />
      ))}

      {/* Hexagons */}
      {HEX_POSITIONS.map((h, i) => {
        const pulse = interpolate(
          Math.sin((frame / fps) * 0.8 + i * 1.2),
          [-1, 1],
          [0.05, 0.18]
        );
        return (
          <polygon
            key={i}
            points={hexPoints(h.cx, h.cy, h.r)}
            fill="none"
            stroke="#2563EB"
            strokeWidth="1"
            strokeOpacity={pulse}
          />
        );
      })}

      {/* Floating particles */}
      {particles.map((p) => {
        const y = ((p.y - (frame * p.speed) % 1080) + 1080) % 1080;
        const x = p.x + Math.sin(frame * 0.02 + p.id) * 15 * p.drift;
        return (
          <circle
            key={p.id}
            cx={x}
            cy={y}
            r={p.size}
            fill="#3B82F6"
            opacity={p.opacity * interpolate(Math.sin(frame * 0.05 + p.id), [-1, 1], [0.5, 1])}
          />
        );
      })}
    </svg>
  );
};
