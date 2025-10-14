import React, { useRef, useState, useEffect } from "react";
import { getGlassContainerStyle } from "@/lib/glassStyles";
import { ChevronDown } from "lucide-react"; // Swap for any icon or SVG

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
        <ul
          className={`
            absolute left-0 right-0 mt-2 z-30 rounded-2xl
            py-2 shadow-lg border border-white/10
            backdrop-blur-sm
          `}
          style={{
            ...getGlassContainerStyle(),
            backgroundColor: "rgba(22, 34, 56, 0.92)",
            maxHeight: 240,
            overflowY: "auto",
          }}
          tabIndex={-1}
          role="listbox"
        >
          {options.map((opt) => (
            <li
              key={opt.value}
              role="option"
              aria-selected={opt.value === value}
              className={`
                w-full px-4 py-2 text-left cursor-pointer rounded-xl
                hover:bg-white/10 transition-all duration-150
                ${opt.value === value ? "bg-white/10 font-bold" : ""}
              `}
              style={{
                color: "#fff",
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
      )}
    </div>
  );
};

export default GlassDropdown;
