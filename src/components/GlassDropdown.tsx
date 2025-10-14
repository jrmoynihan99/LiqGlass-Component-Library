import React, { useRef, useState, useEffect } from "react";
import { getGlassContainerStyle } from "@/lib/glassStyles";
import { ChevronDown } from "lucide-react";

interface Option {
  value: string;
  label: string;
}

interface GlassDropdownProps {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export const GlassDropdown: React.FC<GlassDropdownProps> = ({
  value,
  options,
  onChange,
  placeholder = "Select…",
  disabled = false,
  className = "",
}) => {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close dropdown if click outside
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

  const selected = options.find((opt) => opt.value === value);

  return (
    <div className={`relative w-full max-w-xs ${className}`}>
      {/* Button */}
      <button
        ref={buttonRef}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={`
          flex items-center justify-between w-full px-4 py-3 rounded-2xl
          transition-all duration-200 select-none cursor-pointer
          ${disabled ? "opacity-60 pointer-events-none" : ""}
        `}
        style={{
          ...getGlassContainerStyle(),
          minHeight: 48,
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={`truncate ${!selected ? "text-white/40" : ""}`}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown size={20} className="ml-2 text-white/60 shrink-0" />
      </button>

      {/* Dropdown Popover */}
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
            .dropdown-list::-webkit-scrollbar {
              display: none;
            }
            /* Hide scrollbar for IE, Edge and Firefox */
            .dropdown-list {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
          <ul
            className="absolute left-0 right-0 mt-2 z-30 rounded-2xl py-2 dropdown-list"
            style={{
              ...getGlassContainerStyle(),
              maxHeight: 240,
              overflowY: "auto",
              transformOrigin: "top center",
              animation:
                "dropdownSpill 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
            }}
            tabIndex={-1}
            role="listbox"
          >
            {options.map((opt, index) => (
              <li
                key={opt.value}
                role="option"
                aria-selected={opt.value === value}
                className={`
                  w-full px-4 py-2 text-left cursor-pointer
                  transition-all duration-150
                  ${opt.value === value ? "font-medium" : ""}
                `}
                style={{
                  color:
                    opt.value === value ? "#fff" : "rgba(255, 255, 255, 0.8)",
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
                  if (opt.value !== value) onChange(opt.value);
                }}
              >
                {opt.label}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default GlassDropdown;
