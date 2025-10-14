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
      className={`
          p-6
          bg-white/10
          backdrop-blur-sm
          rounded-2xl
          ${isDark ? "text-white" : "text-gray-900"}
          ${className}
        `}
      style={glassStyle}
    >
      {children}
    </div>
  );
};
