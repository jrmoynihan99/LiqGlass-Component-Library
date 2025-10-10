import React from "react";
import { getGlassContainerMediumStyle } from "@/lib/glassStyles";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  isDark?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  isDark = true,
}) => {
  const glassStyle = getGlassContainerMediumStyle();

  return (
    <div
      style={glassStyle}
      className={`
        p-6
        ${isDark ? "text-white" : "text-gray-900"}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
