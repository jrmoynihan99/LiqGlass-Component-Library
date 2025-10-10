import React from "react";
import { getGlassContainerStyle } from "@/lib/glassStyles";

interface GlassButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  children,
  onClick,
  className = "",
}) => {
  const glassStyle = getGlassContainerStyle();

  return (
    <button
      onClick={onClick}
      style={glassStyle}
      className={`
        px-8 py-4
        text-white font-medium
        hover:bg-white/15
        active:scale-95
        transition-all duration-300
        ${className}
      `}
    >
      {children}
    </button>
  );
};
