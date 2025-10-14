import React from "react";
import { getGlassContainerStyle } from "@/lib/glassStyles";

interface GlassAvatarProps {
  src?: string;
  alt?: string;
  size?: number; // pixels (default: 56)
  initials?: string;
  status?: "online" | "offline" | "busy";
  className?: string;
}

export const GlassAvatar: React.FC<GlassAvatarProps> = ({
  src,
  alt = "",
  size = 56,
  initials,
  status,
  className = "",
}) => {
  // Pick initials if no image
  const renderContent = () => {
    if (src)
      return (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover rounded-full"
          draggable={false}
        />
      );
    if (initials)
      return (
        <span className="font-semibold text-xl select-none tracking-tight">
          {initials}
        </span>
      );
    // Default fallback
    return (
      <span className="font-semibold text-xl text-gray-400 select-none">?</span>
    );
  };

  // Status dot color
  const statusColor =
    status === "online" ? "#22c55e" : status === "busy" ? "#f59e42" : "#64748b"; // gray for offline/undefined

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{
        width: size,
        height: size,
        ...getGlassContainerStyle(),
        boxShadow:
          "0 0 0 2.5px rgba(255,255,255,0.55), 0 2px 8px 0px rgba(0,0,0,0.08)",
        overflow: "hidden",
        background: "rgba(255,255,255,0.14)",
        userSelect: "none",
      }}
    >
      {renderContent()}
      {status && (
        <span
          style={{
            position: "absolute",
            bottom: 6,
            right: 6,
            width: size * 0.22,
            height: size * 0.22,
            background: statusColor,
            borderRadius: "50%",
            border: "2.5px solid rgba(255,255,255,0.8)",
            boxShadow: "0 1.5px 6px 0px rgba(0,0,0,0.12)",
            zIndex: 2,
          }}
        />
      )}
    </div>
  );
};

export default GlassAvatar;
