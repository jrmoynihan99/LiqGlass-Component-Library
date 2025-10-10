import React from "react";
import { getGlassContainerMediumStyle } from "@/lib/glassStyles";

interface GlassButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  isDark?: boolean;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  children,
  onClick,
  className = "",
  isDark = true,
}) => {
  const glassStyle = getGlassContainerMediumStyle();

  return (
    <button
      onClick={onClick}
      style={glassStyle}
      className={`
        px-8 py-4
        font-medium
        hover:bg-white/15
        active:scale-95
        transition-all duration-300
        ${isDark ? "text-white" : "text-gray-900"}
        ${className}
      `}
    >
      {children}
    </button>
  );
};
