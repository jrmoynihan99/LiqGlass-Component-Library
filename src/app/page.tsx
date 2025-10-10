"use client";
import React, { useState } from "react";
import { Header } from "@/components/Header";
import { ComponentFrame } from "@/components/ComponentFrame";
import { GlassButton } from "@/components/GlassButton";
import { GlassCard } from "@/components/GlassCard";

export default function Home() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div
      className={`
      min-h-screen p-8 transition-colors duration-500
      ${
        isDark
          ? "bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
          : "bg-gradient-to-br from-gray-100 via-gray-200 to-gray-100"
      }
    `}
    >
      <Header isDark={isDark} onThemeToggle={() => setIsDark(!isDark)} />

      {/* Component Gallery Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Frame 1: Glass Button */}
        <ComponentFrame title="Glass Button" isDark={isDark}>
          <GlassButton onClick={() => alert("Button clicked!")} isDark={isDark}>
            Click Me
          </GlassButton>
        </ComponentFrame>

        {/* Frame 2: Glass Card */}
        <ComponentFrame title="Glass Card" isDark={isDark}>
          <GlassCard className="w-80" isDark={isDark}>
            <h3
              className={`text-xl font-bold mb-2 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Beautiful Design
            </h3>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? "text-white/80" : "text-gray-700"
              }`}
            >
              This card demonstrates the liquid glass effect with backdrop blur
              and subtle transparency, creating depth and visual interest.
            </p>
            <div
              className={`mt-4 pt-4 ${
                isDark
                  ? "border-t border-white/20"
                  : "border-t border-gray-900/20"
              }`}
            >
              <GlassButton isDark={isDark}>Learn More</GlassButton>
            </div>
          </GlassCard>
        </ComponentFrame>

        {/* Frame 3: Multiple Buttons */}
        <ComponentFrame title="Button Group" isDark={isDark}>
          <div className="flex gap-4">
            <GlassButton isDark={isDark}>Primary</GlassButton>
            <GlassButton isDark={isDark}>Secondary</GlassButton>
          </div>
        </ComponentFrame>

        {/* Frame 4: Nested Glass */}
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassCard isDark={isDark}>
            <h3
              className={`text-lg font-semibold mb-4 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Glass Container
            </h3>
            <GlassButton isDark={isDark}>Nested Button</GlassButton>
          </GlassCard>
        </ComponentFrame>
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassCard isDark={isDark}>
            <h3
              className={`text-lg font-semibold mb-4 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Glass Container
            </h3>
            <GlassButton isDark={isDark}>Nested Button</GlassButton>
          </GlassCard>
        </ComponentFrame>
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassCard isDark={isDark}>
            <h3
              className={`text-lg font-semibold mb-4 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Glass Container
            </h3>
            <GlassButton isDark={isDark}>Nested Button</GlassButton>
          </GlassCard>
        </ComponentFrame>
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassCard isDark={isDark}>
            <h3
              className={`text-lg font-semibold mb-4 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Glass Container
            </h3>
            <GlassButton isDark={isDark}>Nested Button</GlassButton>
          </GlassCard>
        </ComponentFrame>
      </div>
    </div>
  );
}
