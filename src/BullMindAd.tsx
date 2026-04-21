import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { Background } from "./components/Background";
import { Scene1Intro } from "./components/Scene1Intro";
import { Scene2Hook } from "./components/Scene2Hook";
import { Scene3Value } from "./components/Scene3Value";
import { Scene4CTA } from "./components/Scene4CTA";
import { Scene5Outro } from "./components/Scene5Outro";
import { SceneTransition } from "./components/SceneTransition";

// Scene timing (all in frames at 30fps)
// Scene 1: 0–70   (0–2.3s)  intro
// Scene 2: 60–180 (2–6s)    hook
// Scene 3: 170–410 (5.6–13.6s) value
// Scene 4: 400–600 (13.3–20s) CTA
// Scene 5: 590–750 (19.6–25s) outro

const S1_START = 0;
const S1_DUR = 72;

const S2_START = 60;
const S2_DUR = 124;

const S3_START = 170;
const S3_DUR = 244;

const S4_START = 400;
const S4_DUR = 200;

const S5_START = 590;
const S5_DUR = 160;

export const TOTAL_FRAMES = S5_START + S5_DUR; // 750 = 25s

export const BullMindAd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Vignette that intensifies at scene boundaries
  const vignetteIntensity = 0.6;

  return (
    <AbsoluteFill style={{ background: "#050D1F", overflow: "hidden" }}>
      {/* Persistent background */}
      <AbsoluteFill>
        <Background />
      </AbsoluteFill>

      {/* Vignette overlay */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(5,13,31,0.7) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Scene 1 – Intro */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <SceneTransition durationInFrames={S1_DUR} fadeInFrames={6} fadeOutFrames={16}>
          <Scene1Intro />
        </SceneTransition>
      </Sequence>

      {/* Scene 2 – Hook */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <SceneTransition durationInFrames={S2_DUR} fadeInFrames={12} fadeOutFrames={16}>
          <Scene2Hook />
        </SceneTransition>
      </Sequence>

      {/* Scene 3 – Value Proposition */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <SceneTransition durationInFrames={S3_DUR} fadeInFrames={14} fadeOutFrames={20}>
          <Scene3Value />
        </SceneTransition>
      </Sequence>

      {/* Scene 4 – CTA */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <SceneTransition durationInFrames={S4_DUR} fadeInFrames={16} fadeOutFrames={20}>
          <Scene4CTA />
        </SceneTransition>
      </Sequence>

      {/* Scene 5 – Outro */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <SceneTransition durationInFrames={S5_DUR} fadeInFrames={18} fadeOutFrames={24}>
          <Scene5Outro />
        </SceneTransition>
      </Sequence>

      {/* Bottom progress bar */}
      <AbsoluteFill
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: 3,
            width: `${(frame / TOTAL_FRAMES) * 100}%`,
            background: "linear-gradient(90deg, #1D4ED8, #3B82F6, #F59E0B)",
            opacity: 0.7,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
