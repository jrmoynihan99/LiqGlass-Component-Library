"use client";

import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { glassStyles } from "@/lib/glassStyles";

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, onThemeToggle }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <style jsx>{`
        .header-toggle {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 88px;
          height: 41.6px;
          box-sizing: border-box;
          padding: 3.2px;
          border: none;
          border-radius: 99em;
          background-color: ${glassStyles.container.backgroundColor};
          backdrop-filter: ${glassStyles.container.backdropFilter};
          box-shadow: ${glassStyles.container.boxShadow};
          transition: ${glassStyles.container.transition};
        }

        .header-toggle__input {
          clip: rect(0 0 0 0);
          clip-path: inset(100%);
          height: 1px;
          width: 1px;
          overflow: hidden;
          position: absolute;
          white-space: nowrap;
        }

        .header-toggle__icon {
          width: 16px;
          height: 16px;
          transition: scale 200ms cubic-bezier(0.5, 0, 0, 1);
        }

        .header-toggle__option {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          flex: 1;
          height: 100%;
          box-sizing: border-box;
          border-radius: 99em;
          opacity: 1;
          transition: all 160ms;
          color: ${isDark ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.7)"};
          cursor: pointer;
        }

        .header-toggle__option:hover {
          color: #03d5ff;
        }

        .header-toggle__option:hover .header-toggle__icon {
          scale: 1.2;
        }

        .header-toggle__option:has(input:checked) {
          color: ${isDark ? "rgba(255, 255, 255, 1)" : "rgba(0, 0, 0, 1)"};
        }

        .header-toggle__option:has(input:checked) .header-toggle__icon {
          scale: 1;
        }

        .header-toggle::after {
          content: "";
          position: absolute;
          left: ${isDark ? "3.2px" : "calc(50% - 3.2px)"};
          top: 3.2px;
          width: calc((100% - 6.4px) / 2);
          height: calc(100% - 6.4px);
          border-radius: 99em;
          background-color: ${glassStyles.pill.backgroundColor};
          box-shadow: ${glassStyles.pill.boxShadow};
          z-index: 0;
          transition: left 400ms cubic-bezier(1, 0, 0.4, 1);
          animation: scaleToggleTheme 440ms ease;
        }

        @keyframes scaleToggleTheme {
          0% {
            scale: 1 1;
          }
          50% {
            scale: 1.1 1;
          }
          100% {
            scale: 1 1;
          }
        }
      `}</style>

      <header
        className={`
          transition-all duration-300 -mx-8
          ${
            isScrolled
              ? "sticky top-0 z-50 mb-8 px-8 rounded-b-3xl"
              : "mb-8 px-8"
          }
        `}
        style={
          isScrolled
            ? {
                backgroundColor: glassStyles.containerMedium.backgroundColor,
                backdropFilter: glassStyles.containerMedium.backdropFilter,
                boxShadow: glassStyles.containerMedium.boxShadow,
              }
            : undefined
        }
      >
        <div
          className={`
            max-w-7xl mx-auto flex items-center justify-between transition-all duration-300
            ${isScrolled ? "py-3" : "py-0"}
          `}
        >
          <div
            className={`flex flex-col justify-center transition-all duration-300 ${
              isScrolled ? "min-h-0" : "min-h-[100px]"
            }`}
          >
            <h1
              className={`font-bold transition-all duration-300 ${
                isScrolled ? "text-xl mb-0" : "text-4xl mb-2"
              } ${isDark ? "text-white" : "text-gray-900"}`}
            >
              Liquid Glass Component Library
            </h1>
            <p
              className={`transition-all duration-300 ${
                isScrolled ? "opacity-0 h-0 overflow-hidden" : "opacity-100"
              } ${isDark ? "text-white/70" : "text-gray-700"}`}
            >
              iOS 29 inspired glassmorphic components
            </p>
          </div>

          {/* Theme Toggle */}
          <fieldset className="header-toggle">
            <label className="header-toggle__option">
              <input
                className="header-toggle__input"
                type="radio"
                name="theme"
                checked={isDark}
                onChange={() => isDark || onThemeToggle()}
              />
              <Moon className="header-toggle__icon" strokeWidth={2} />
            </label>

            <label className="header-toggle__option">
              <input
                className="header-toggle__input"
                type="radio"
                name="theme"
                checked={!isDark}
                onChange={() => !isDark || onThemeToggle()}
              />
              <Sun className="header-toggle__icon" strokeWidth={2} />
            </label>
          </fieldset>
        </div>
      </header>
    </>
  );
};
