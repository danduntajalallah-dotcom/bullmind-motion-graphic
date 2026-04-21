import React from "react";
import { registerRoot, Composition } from "remotion";
import { BullMindAd, TOTAL_FRAMES } from "./BullMindAd";

const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BullMindAd"
        component={BullMindAd}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};

registerRoot(RemotionRoot);
