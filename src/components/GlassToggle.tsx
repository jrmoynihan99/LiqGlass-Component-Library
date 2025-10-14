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
          width: 50,
          height: 28,
          ...getGlassContainerStyle(),
          background: checked
            ? `linear-gradient(90deg, ${fillColor} 60%, rgba(255,255,255,0.15))`
            : getGlassContainerStyle().backgroundColor,
          transition: "background 0.2s cubic-bezier(.6,0,.4,1)",
          borderRadius: 999,
        }}
        tabIndex={0}
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        onKeyDown={(e) => {
          if (disabled) return;
          if (e.key === " " || e.key === "Enter") onChange(!checked);
        }}
      >
        {/* Thumb */}
        <div
          style={{
            position: "absolute",
            top: 3,
            left: checked ? 24 : 3,
            width: 22,
            height: 22,
            ...getGlassPillStyle(),
            backgroundColor: "#fff",
            boxShadow: "0 2px 6px rgba(0,0,0,0.10)",
            border: `2px solid ${fillColor}`,
            transition: "left 0.20s cubic-bezier(.6,0,.4,1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        ></div>
      </div>
    </label>
  );
};

export default GlassToggle;
