import React from "react";
import { getGlassContainerMediumStyle } from "@/lib/glassStyles";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
}) => {
  const glassStyle = getGlassContainerMediumStyle();

  return (
    <div
      style={glassStyle}
      className={`
        p-6
        ${className}
      `}
    >
      {children}
    </div>
  );
};
