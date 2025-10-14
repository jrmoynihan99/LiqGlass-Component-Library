import React from "react";
import { getGlassContainerStyle, getGlassPillStyle } from "@/lib/glassStyles";

interface GlassToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  fillColor?: string; // e.g., "#38bdf8" or any Tailwind color
  className?: string;
}

export const GlassToggle: React.FC<GlassToggleProps> = ({
  checked,
  onChange,
  disabled = false,
  label,
  fillColor = "#38bdf8", // sky-400
  className = "",
}) => {
  const [isPressed, setIsPressed] = React.useState(false);

  // Match slider thumb dimensions
  const THUMB_HEIGHT = 36;
  const THUMB_WIDTH = 56;
  const TRACK_HEIGHT = 36;
  const TRACK_WIDTH = 90; // Smaller container, less travel distance

  const handleInteractionStart = () => {
    if (!disabled) setIsPressed(true);
  };

  const handleInteractionEnd = () => {
    if (!disabled) {
      setIsPressed(false);
      onChange(!checked);
    }
  };

  return (
    <label
      className={`flex items-center gap-3 cursor-pointer select-none ${
        disabled ? "opacity-60 pointer-events-none" : ""
      } ${className}`}
    >
      {/* Optional Label */}
      {label && <span className="text-base font-medium">{label}</span>}

      {/* Toggle Track */}
      <div
        className="relative"
        style={{
          width: TRACK_WIDTH,
          height: TRACK_HEIGHT,
          ...getGlassContainerStyle(),
          background: checked
            ? `linear-gradient(90deg, ${fillColor} 40%, transparent 90%)`
            : getGlassContainerStyle().backgroundColor,
          transition: "background 0.3s cubic-bezier(.6,0,.4,1)",
          borderRadius: 999,
        }}
        tabIndex={0}
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        onMouseDown={handleInteractionStart}
        onMouseUp={handleInteractionEnd}
        onMouseLeave={() => setIsPressed(false)}
        onTouchStart={handleInteractionStart}
        onTouchEnd={handleInteractionEnd}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === " " || e.key === "Enter") onChange(!checked);
        }}
      >
        {/* Thumb - pill shaped like slider */}
        <div
          style={{
            position: "absolute",
            top: 0,
            // When OFF (left side): stay at 0, stretch right
            // When ON (right side): stay at right edge, stretch left
            left: checked
              ? isPressed
                ? TRACK_WIDTH - THUMB_WIDTH - 8
                : TRACK_WIDTH - THUMB_WIDTH // Stretch left when ON
              : 0, // Stay at 0 when OFF
            width: isPressed ? THUMB_WIDTH + 8 : THUMB_WIDTH, // Stretch by 8px
            height: THUMB_HEIGHT,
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
            border: `2px solid ${fillColor}`,
            // Smooth transition for both movement and size changes
            transition: isPressed
              ? "left 0.15s cubic-bezier(.6,0,.4,1), width 0.15s cubic-bezier(.6,0,.4,1)"
              : "left 0.35s cubic-bezier(.6,0,.4,1), width 0.35s cubic-bezier(.6,0,.4,1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        />
      </div>
    </label>
  );
};

export default GlassToggle;
