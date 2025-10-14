"use client";
import React, { useState } from "react";
import { Header } from "@/components/Header";
import { ComponentFrame } from "@/components/ComponentFrame";
import GlassButton from "@/components/GlassButton";
import { GlassCard } from "@/components/GlassCard";
import GlassSlider from "@/components/GlassSlider";
import GlassInput from "@/components/GlassInput";
import GlassToggle from "@/components/GlassToggle";
import GlassDropdown from "@/components/GlassDropdown";
import GlassAvatar from "@/components/GlassAvatar";
import GlassDropdownButton from "@/components/GlassDropdownButton";
import { Search, User, Settings, LogOut } from "lucide-react"; // or use your own icon
export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [sliderValue, setSliderValue] = useState(40);
  const [text, setText] = React.useState("");
  const [on, setOn] = useState(false);
  const options = [
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
    { value: "orange", label: "Orange" },
  ];
  const [value, setValue] = useState("");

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
          <GlassButton onClick={() => alert("Button clicked!")} size="sm">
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
              Glasmorphic Card
            </h3>
            <p
              className={`text-sm leading-relaxed ${
                isDark ? "text-white/80" : "text-gray-700"
              }`}
            >
              This card demonstrates the glass effect with backdrop blur and
              subtle transparency, perfect for overlaying content on media
              backgrounds.
            </p>
            <div
              className={`mt-4 pt-4 ${
                isDark
                  ? "border-t border-white/20"
                  : "border-t border-gray-900/20"
              }`}
            >
              <GlassButton size="sm">Learn More</GlassButton>
            </div>
          </GlassCard>
        </ComponentFrame>

        {/* Frame 3: Multiple Buttons */}
        <ComponentFrame title="Button Group" isDark={isDark}>
          <GlassSlider
            value={sliderValue}
            min={0}
            max={100}
            step={1}
            onChange={setSliderValue}
            fillColor="#0ea5e9" // Tailwind blue-500
          />
        </ComponentFrame>

        {/* Frame 4: Input */}
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassInput
            placeholder="Search"
            leftIcon={<Search size={20} />}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </ComponentFrame>

        {/* Frame 5: Toggle */}
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassToggle checked={on} onChange={setOn} />
        </ComponentFrame>

        {/* Frame 6: Dropdown */}
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassDropdown
            value={value}
            onChange={setValue}
            options={options}
            placeholder="Choose a fruit"
          />
        </ComponentFrame>

        {/* Frame 8: Nested Glass */}
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassDropdownButton
            buttonLabel="Account"
            buttonIcon={<User />}
            options={[
              {
                label: "Settings",
                value: "settings",
                icon: <Settings size={16} />,
                onClick: () => alert("Go to settings!"),
              },
              {
                label: "Log out",
                value: "logout",
                icon: <LogOut size={16} />,
                onClick: () => alert("Logged out!"),
              },
            ]}
          />
        </ComponentFrame>

        {/* Frame 7: Avatar */}
        <ComponentFrame title="Nested Components" isDark={isDark}>
          <GlassAvatar initials="JM" size={48} status="online" />
        </ComponentFrame>
      </div>
    </div>
  );
}
