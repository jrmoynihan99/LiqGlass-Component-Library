import React from "react";
import { getGlassContainerStyle } from "@/lib/glassStyles";

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
  isDark?: boolean;
  className?: string;
}

export const GlassInput: React.FC<GlassInputProps> = ({
  leftIcon,
  rightIcon,
  error,
  isDark = true,
  className = "",
  ...props
}) => {
  return (
    <div className="w-full flex flex-col">
      <div
        className={`
          flex items-center w-full px-4 py-3 rounded-2xl transition-all duration-300
          focus-within:ring-2 focus-within:ring-blue-400
          ${isDark ? "text-white" : "text-gray-900"}
          ${error ? "ring-2 ring-red-400" : ""}
          ${className}
        `}
        style={{
          ...getGlassContainerStyle(),
          minHeight: 48,
          boxShadow: error
            ? "0 0 0 2px #f87171, 0 1.5px 8px 0px rgba(0,0,0,0.10)"
            : getGlassContainerStyle().boxShadow,
        }}
      >
        {leftIcon && <span className="mr-2 flex items-center">{leftIcon}</span>}
        <input
          {...props}
          className={`
            flex-1 bg-transparent border-none outline-none placeholder:text-white/40 text-base
            ${isDark ? "text-white" : "text-gray-900"}
          `}
        />
        {rightIcon && (
          <span className="ml-2 flex items-center">{rightIcon}</span>
        )}
      </div>
      {error && <span className="mt-1 ml-1 text-sm text-red-400">{error}</span>}
    </div>
  );
};

export default GlassInput;
