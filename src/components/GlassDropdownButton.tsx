import React, { useRef, useState, useEffect } from "react";
import { getGlassContainerStyle } from "@/lib/glassStyles";
import { ChevronDown } from "lucide-react";

interface MenuOption {
  label: string;
  value: string;
  icon?: React.ReactNode;
  onClick?: () => void; // Optional for menu item-specific action
}

interface GlassDropdownButtonProps {
  options: MenuOption[];
  buttonLabel: string;
  buttonIcon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

export const GlassDropdownButton: React.FC<GlassDropdownButtonProps> = ({
  options,
  buttonLabel,
  buttonIcon,
  disabled = false,
  className = "",
}) => {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handle = (e: MouseEvent) => {
      if (buttonRef.current && !buttonRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  // Simple key navigation/close
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Glass Button */}
      <button
        ref={buttonRef}
        type="button"
        disabled={disabled}
        className={`
          flex items-center gap-2 px-5 py-3 rounded-2xl
          transition-all duration-200 select-none cursor-pointer
          ${disabled ? "opacity-60 pointer-events-none" : ""}
        `}
        style={{
          ...getGlassContainerStyle(),
          minHeight: 44,
        }}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {buttonIcon && <span>{buttonIcon}</span>}
        <span className="font-semibold">{buttonLabel}</span>
        <ChevronDown size={18} className="text-white/60" />
      </button>

      {/* Glass Menu */}
      {open && (
        <>
          <style>{`
            @keyframes dropdownSpill {
              0% {
                opacity: 0;
                transform: scaleY(0) translateY(-10px);
              }
              100% {
                opacity: 1;
                transform: scaleY(1) translateY(0);
              }
            }
            @keyframes itemSlideIn {
              0% {
                opacity: 0;
                transform: translateX(-10px);
              }
              100% {
                opacity: 1;
                transform: translateX(0);
              }
            }
            /* Hide scrollbar for Chrome, Safari and Opera */
            .dropdown-menu::-webkit-scrollbar {
              display: none;
            }
            /* Hide scrollbar for IE, Edge and Firefox */
            .dropdown-menu {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
          <div
            className="absolute left-0 mt-2 min-w-[150px] z-30 rounded-2xl py-2 dropdown-menu"
            style={{
              ...getGlassContainerStyle(),
              transformOrigin: "top center",
              animation:
                "dropdownSpill 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
              maxHeight: 240,
              overflowY: "auto",
            }}
            tabIndex={-1}
            role="menu"
          >
            {options.map((opt, index) => (
              <button
                key={opt.value}
                type="button"
                role="menuitem"
                tabIndex={0}
                className={`
                  w-full flex items-center gap-2 px-4 py-2 text-left
                  rounded-xl transition-all duration-150 font-medium
                `}
                style={{
                  outline: "none",
                  cursor: "pointer",
                  color: "rgba(255, 255, 255, 0.8)",
                  opacity: 0,
                  animation: `itemSlideIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards`,
                  animationDelay: `${0.05 + index * 0.03}s`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
                onClick={() => {
                  setOpen(false);
                  opt.onClick?.();
                }}
              >
                {opt.icon && <span>{opt.icon}</span>}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default GlassDropdownButton;
