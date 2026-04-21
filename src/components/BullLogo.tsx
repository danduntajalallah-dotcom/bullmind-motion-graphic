import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface BullLogoProps {
  startFrame?: number;
  size?: number;
  showText?: boolean;
}

export const BullLogo: React.FC<BullLogoProps> = ({
  startFrame = 0,
  size = 200,
  showText = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - startFrame;

  const scale = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
    from: 0,
    to: 1,
  });

  const opacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(localFrame, [10, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textY = interpolate(localFrame, [10, 22], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle pulse after entrance
  const pulse = localFrame > 30
    ? interpolate(Math.sin((localFrame - 30) * 0.06), [-1, 1], [0.97, 1.03])
    : 1;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity,
        transform: `scale(${scale * pulse})`,
        transformOrigin: "center center",
      }}
    >
      {/* Diamond + Bull SVG icon */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <filter id="logoGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Diamond shape */}
        <polygon
          points="100,10 185,100 100,190 15,100"
          fill="url(#logoGrad)"
          filter="url(#logoGlow)"
        />

        {/* Bull silhouette (simplified) */}
        {/* Body */}
        <ellipse cx="100" cy="115" rx="35" ry="38" fill="white" opacity="0.95" />
        {/* Head */}
        <ellipse cx="100" cy="82" rx="26" ry="24" fill="white" opacity="0.95" />
        {/* Left horn */}
        <path d="M76,68 Q60,48 70,38 Q72,55 80,62" fill="white" opacity="0.95" />
        {/* Right horn */}
        <path d="M124,68 Q140,48 130,38 Q128,55 120,62" fill="white" opacity="0.95" />
        {/* Nose */}
        <ellipse cx="100" cy="96" rx="14" ry="10" fill="#1D4ED8" opacity="0.6" />
        <circle cx="95" cy="95" r="3" fill="white" opacity="0.7" />
        <circle cx="105" cy="95" r="3" fill="white" opacity="0.7" />
        {/* Ears */}
        <ellipse cx="74" cy="78" rx="8" ry="11" fill="white" opacity="0.9" />
        <ellipse cx="126" cy="78" rx="8" ry="11" fill="white" opacity="0.9" />
        {/* Headset arc */}
        <path
          d="M68,78 Q100,48 132,78"
          stroke="white"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          opacity="0.95"
        />
        {/* Headset left cup */}
        <rect x="60" y="74" width="12" height="14" rx="4" fill="white" opacity="0.95" />
        {/* Headset right cup */}
        <rect x="128" y="74" width="12" height="14" rx="4" fill="white" opacity="0.95" />
        {/* Mic arm */}
        <path
          d="M128,88 Q138,100 130,108"
          stroke="white"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          opacity="0.9"
        />
        <circle cx="130" cy="110" r="4" fill="white" opacity="0.9" />

        {/* Glow ring */}
        <polygon
          points="100,10 185,100 100,190 15,100"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2"
          opacity="0.5"
        />
      </svg>

      {showText && (
        <div
          style={{
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontSize: size * 0.22,
              fontWeight: 800,
              color: "#FFFFFF",
              fontFamily: "system-ui, -apple-system, sans-serif",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            BULL<span style={{ color: "#F59E0B" }}>MIND</span>
          </div>
          <div
            style={{
              fontSize: size * 0.09,
              fontWeight: 400,
              color: "#3B82F6",
              fontFamily: "system-ui, -apple-system, sans-serif",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginTop: 4,
            }}
          >
            CONSULTANT
          </div>
        </div>
      )}
    </div>
  );
};
