import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BullLogo } from "./BullLogo";

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flash/burst at frame 0
  const burstOpacity = interpolate(frame, [0, 4, 12], [1, 0.6, 0], {
    extrapolateRight: "clamp",
  });

  const burstScale = interpolate(frame, [0, 12], [0.5, 2.5], {
    extrapolateRight: "clamp",
  });

  // Blue ring expand
  const ringScale = spring({
    frame,
    fps,
    config: { damping: 30, stiffness: 80, mass: 1 },
    from: 0,
    to: 1,
  });

  const ringOpacity = interpolate(frame, [0, 6, 40, 60], [0, 0.6, 0.3, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Impact burst */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, #2563EB44 0%, transparent 70%)",
          opacity: burstOpacity,
          transform: `scale(${burstScale})`,
        }}
      />

      {/* Expanding ring */}
      <div
        style={{
          position: "absolute",
          width: 320,
          height: 320,
          borderRadius: "50%",
          border: "2px solid #3B82F6",
          opacity: ringOpacity,
          transform: `scale(${ringScale * 1.8})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 320,
          height: 320,
          borderRadius: "50%",
          border: "1px solid #2563EB",
          opacity: ringOpacity * 0.6,
          transform: `scale(${ringScale * 2.5})`,
        }}
      />

      <BullLogo startFrame={0} size={240} showText={true} />
    </div>
  );
};
