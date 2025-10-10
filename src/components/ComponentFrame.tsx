import React, { useState } from "react";
import { BackgroundToggle } from "./BackgroundToggle";
import { getGlassContainerMediumStyle } from "@/lib/glassStyles";

interface ComponentFrameProps {
  children: React.ReactNode;
  title: string;
  isDark?: boolean;
}

type BackgroundOption = "none" | "redSand" | "forestWater";

export const ComponentFrame: React.FC<ComponentFrameProps> = ({
  children,
  title,
  isDark = true,
}) => {
  const [backgroundOption, setBackgroundOption] =
    useState<BackgroundOption>("redSand");
  const glassStyle = getGlassContainerMediumStyle();

  return (
    <div
      className="relative w-full h-[400px] overflow-hidden bg-gray-900"
      style={glassStyle}
    >
      {/* Background toggle */}
      <div className="absolute top-4 right-4 z-20">
        <BackgroundToggle
          value={backgroundOption}
          onChange={setBackgroundOption}
        />
      </div>

      {/* Video Background (inside frame) */}
      {backgroundOption !== "none" && (
        <div className="absolute inset-[4px] rounded-3xl overflow-hidden">
          <video
            key={backgroundOption}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={`/assets/${backgroundOption}.mp4`} type="video/mp4" />
          </video>
        </div>
      )}

      {/* Component showcase area */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
        {children}
      </div>
    </div>
  );
};
