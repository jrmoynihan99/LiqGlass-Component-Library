import React from "react";
import { getGlassContainerStyle, getGlassPillStyle } from "@/lib/glassStyles";

interface GlassSliderProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
  fillColor?: string; // tailwind or hex, e.g. '#1678fa' or 'bg-blue-500'
  className?: string;
  disabled?: boolean;
}

export const GlassSlider: React.FC<GlassSliderProps> = ({
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  fillColor = "#1678fa", // Default blue, override as needed
  className = "",
  disabled = false,
}) => {
  const [isDragging, setIsDragging] = React.useState(false);

  // Calculate filled percentage (0 to 1)
  const percent = Math.max(0, Math.min(1, (value - min) / (max - min)));

  // Sizing tokens
  const BAR_HEIGHT = 10;
  const THUMB_HEIGHT = 36;
  const THUMB_WIDTH = 56;

  return (
    <div
      className={`w-full flex items-center select-none relative ${className}`}
      style={{ height: THUMB_HEIGHT }}
    >
      {/* Slider bar with glass and filled/empty tracks */}
      <div
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
        style={{
          height: BAR_HEIGHT,
          ...getGlassContainerStyle(),
          backgroundColor: "rgba(255,255,255,0.18)",
          boxShadow: "none", // Remove outer shadow for the bar
        }}
      >
        {/* Filled progress (left side) */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: BAR_HEIGHT,
            width: `${percent * 100}%`,
            background: fillColor,
            borderRadius: 99,
            transition: isDragging
              ? "none"
              : "width 200ms cubic-bezier(.6,0,.2,1)",
            zIndex: 1,
          }}
        />
        {/* Unfilled area gets the glass background */}
      </div>

      {/* Grabber / Thumb */}
      <div
        style={{
          position: "absolute",
          left: `calc(${percent * 100}% - ${THUMB_WIDTH / 2}px)`,
          top: `calc(50% - ${THUMB_HEIGHT / 2}px)`,
          zIndex: 2,
          width: THUMB_WIDTH,
          height: THUMB_HEIGHT,
          cursor: disabled ? "not-allowed" : isDragging ? "grabbing" : "grab",
          // When not grabbed, use containerMedium styling with blur
          // When grabbed, use the simpler pill style
          ...(isDragging
            ? getGlassPillStyle()
            : {
                backgroundColor: "rgba(187, 187, 188, 0.2)",
                backdropFilter: "blur(12px) saturate(150%)",
                boxShadow: `
              inset 0 0 0 1px rgba(255, 255, 255, 0.1),
              inset 2.5px 4px 0px -2px rgba(255, 255, 255, 0.9),
              inset -2.5px -2.5px 0px -2px rgba(255, 255, 255, 0.8),
              inset -3px -10px 2px -8px rgba(255, 255, 255, 0.6),
              inset -0.4px -1.5px 4px 0px rgba(0, 0, 0, 0.12),
              inset -2px 3px 0px -2px rgba(0, 0, 0, 0.2),
              inset 0px 4px 4px -2px rgba(0, 0, 0, 0.2),
              inset 2.5px -8px 2px -6px rgba(0, 0, 0, 0.1),
              0px 1.5px 8px 0px rgba(0, 0, 0, 0.1),
              0px 9px 24px 0px rgba(0, 0, 0, 0.08)
            `,
                borderRadius: "99em",
              }),
          border: `2px solid ${fillColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          // Always transition position smoothly, add style transitions when changing states
          transition:
            "left 200ms cubic-bezier(.6,0,.2,1), box-shadow 200ms ease, backdrop-filter 200ms ease, background-color 200ms ease",
        }}
        tabIndex={0}
        role="slider"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-disabled={disabled}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === "ArrowLeft" || e.key === "ArrowDown")
            onChange(Math.max(min, value - step));
          if (e.key === "ArrowRight" || e.key === "ArrowUp")
            onChange(Math.min(max, value + step));
        }}
      >
        <span className="sr-only">{value}</span>
      </div>

      {/* Transparent input overlay for pointer/touch events */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        className="absolute left-0 right-0 w-full h-full opacity-0 cursor-pointer z-10"
        onChange={(e) => onChange(Number(e.target.value))}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
        style={{
          // Disable outline for webkit, as we manage focus on the thumb
          appearance: "none",
          WebkitAppearance: "none",
        }}
        aria-label="slider"
      />
    </div>
  );
};

export default GlassSlider;
