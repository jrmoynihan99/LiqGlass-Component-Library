"use client";

import React from "react";
import { ComponentFrame } from "@/components/ComponentFrame";
import { GlassButton } from "@/components/GlassButton";
import { GlassCard } from "@/components/GlassCard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">
          Liquid Glass Component Library
        </h1>
        <p className="text-white/70 mb-6">
          iOS 29 inspired glassmorphic components
        </p>
      </div>

      {/* Component Gallery Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Frame 1: Glass Button */}
        <ComponentFrame title="Glass Button">
          <GlassButton onClick={() => alert("Button clicked!")}>
            Click Me
          </GlassButton>
        </ComponentFrame>

        {/* Frame 2: Glass Card */}
        <ComponentFrame title="Glass Card">
          <GlassCard className="w-80">
            <h3 className="text-xl font-bold text-white mb-2">
              Beautiful Design
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              This card demonstrates the liquid glass effect with backdrop blur
              and subtle transparency, creating depth and visual interest.
            </p>
            <div className="mt-4 pt-4 border-t border-white/20">
              <GlassButton>Learn More</GlassButton>
            </div>
          </GlassCard>
        </ComponentFrame>

        {/* Frame 3: Multiple Buttons */}
        <ComponentFrame title="Button Group">
          <div className="flex gap-4">
            <GlassButton>Primary</GlassButton>
            <GlassButton>Secondary</GlassButton>
          </div>
        </ComponentFrame>

        {/* Frame 4: Nested Glass */}
        <ComponentFrame title="Nested Components">
          <GlassCard>
            <h3 className="text-white text-lg font-semibold mb-4">
              Glass Container
            </h3>
            <GlassButton>Nested Button</GlassButton>
          </GlassCard>
        </ComponentFrame>
      </div>
    </div>
  );
}
