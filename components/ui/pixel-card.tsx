"use client";

import React from "react";
import { motion } from "motion/react";
import { ShineBorder } from "@/components/ui/shine-border";

interface PixelCardProps {
  name: string;
  icon: React.ElementType;
  color: string;
  level?: number;
  variant?: "wood" | "metal" | "tech"; // Frame style
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseEnter?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseLeave?: () => void;
  onFocus?: (e: React.FocusEvent<HTMLButtonElement>) => void;
  onBlur?: () => void;
}

export function PixelCard({
  name,
  icon: Icon,
  color,
  variant = "wood",
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}: PixelCardProps) {
  // Color palette generation based on input color or variant
  const getFrameColors = () => {
    switch (variant) {
      case "wood":
        return {
          main: "#8B4513", // SaddleBrown
          light: "#A0522D", // Sienna
          dark: "#3E1C05", // Dark brown
          shadow: "#2A1202",
          rope: "#C2B280", // Ecru/Rope color
        };
      case "metal":
        return {
          main: "#71797E", // Steel gray
          light: "#BCC6CC", // Metallic Silver
          dark: "#36454F", // Charcoal
          shadow: "#101010",
          rope: "#36454F", // Dark chain
        };
      case "tech":
      default:
        // Use the item's color for a "Tech" frame
        return {
          main: color,
          light: "#ffffff",
          dark: "#000000",
          shadow: "#000000",
          rope: "#ffffff",
        };
    }
  };

  const colors = getFrameColors();

  return (
    <motion.button
      className="group relative flex flex-col items-center justify-start pt-8 pb-2 w-32 md:w-40 h-auto transition-transform active:scale-95 focus:outline-none"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      initial={{ y: 0 }}
      whileHover={{ y: -5 }} // Lift effect on hover
    >
      {/* --- Hanging Rope --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-8 z-0 pointer-events-none">
        {/* The Nail */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a1a1a] shadow-[1px_1px_0_#fff3]"></div>

        {/* Left Rope Segment (Pixelated Line) */}
        {/* We use a series of small divs or a clipped background to simulate a pixel line */}
        <div
          className="absolute top-1 left-[50%] w-[2px] h-[4px] -translate-x-[6px] origin-top-right rotate-[-30deg]"
          style={{
            backgroundColor: colors.rope,
            boxShadow: "1px 1px 0 rgba(0,0,0,0.5)",
          }}
        />
        <div
          className="absolute top-[5px] left-[50%] w-[2px] h-[10px] -translate-x-[12px] origin-top-right rotate-[-20deg]"
          style={{
            backgroundColor: colors.rope,
            boxShadow: "1px 1px 0 rgba(0,0,0,0.5)",
          }}
        />
        <div
          className="absolute top-[14px] left-[50%] w-[2px] h-[14px] -translate-x-[16px] origin-top-right"
          style={{
            backgroundColor: colors.rope,
            boxShadow: "1px 1px 0 rgba(0,0,0,0.5)",
          }}
        />

        {/* Right Rope Segment */}
        <div
          className="absolute top-1 right-[50%] w-[2px] h-[4px] translate-x-[6px] origin-top-left rotate-[30deg]"
          style={{
            backgroundColor: colors.rope,
            boxShadow: "-1px 1px 0 rgba(0,0,0,0.5)",
          }}
        />
        <div
          className="absolute top-[5px] right-[50%] w-[2px] h-[10px] translate-x-[12px] origin-top-left rotate-[20deg]"
          style={{
            backgroundColor: colors.rope,
            boxShadow: "-1px 1px 0 rgba(0,0,0,0.5)",
          }}
        />
        <div
          className="absolute top-[14px] right-[50%] w-[2px] h-[14px] translate-x-[16px] origin-top-left"
          style={{
            backgroundColor: colors.rope,
            boxShadow: "-1px 1px 0 rgba(0,0,0,0.5)",
          }}
        />
      </div>

      {/* --- The Pixel Frame --- */}
      <div
        className="relative z-10 p-2 bg-[#e2e2e2] transition-colors duration-200"
        style={{
          // Complex Box Shadow for Pixel Frame
          boxShadow: `
            /* Outer Border (Black/Dark) */
            -4px 0 0 0 ${colors.dark},
            4px 0 0 0 ${colors.dark},
            0 -4px 0 0 ${colors.dark},
            0 4px 0 0 ${colors.dark},
            /* Corners */
            -4px -4px 0 0 ${colors.dark},
            4px -4px 0 0 ${colors.dark},
            -4px 4px 0 0 ${colors.dark},
            4px 4px 0 0 ${colors.dark},
            
            /* 3D Depth (Shadow bottom/right) */
            6px 6px 0 0 rgba(0,0,0,0.3),

            /* Frame Body (Main Color) - Inner Ring 1 */
            0 0 0 4px ${colors.main},
            
            /* Frame Highlight (Top/Left) */
            -4px 0 0 0 ${colors.light} inset,
            0 4px 0 0 ${colors.light} inset
          `,
          imageRendering: "pixelated",
          width: "100%",
          aspectRatio: "1/1",
          backgroundColor: "#e2e2e2", // Explicitly opaque background color
        }}
      >
        {/* Corner Brackets (Decorations) */}
        <div className="absolute -top-1 -left-1 w-3 h-3 bg-[#FFD700] border border-black shadow-[1px_1px_0_rgba(0,0,0,0.5)] z-20" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#FFD700] border border-black shadow-[1px_1px_0_rgba(0,0,0,0.5)] z-20" />
        <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-[#FFD700] border border-black shadow-[1px_1px_0_rgba(0,0,0,0.5)] z-20" />
        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#FFD700] border border-black shadow-[1px_1px_0_rgba(0,0,0,0.5)] z-20" />

        {/* Inner Content Area (The "Canvas") */}
        <div className="w-full h-full bg-[#2a2a2a] relative overflow-hidden flex flex-col items-center justify-center">
          {/* Static Border (The dark inner frame) */}
          <div className="absolute inset-0 border-4 border-[#1a1a1a] pointer-events-none z-20" />

          {/* Shine Effect on Border */}
          <ShineBorder
            className="absolute inset-0 w-full h-full pointer-events-none z-30 bg-transparent p-0"
            borderWidth={4}
            borderRadius={0}
            color={[color, "#ffffff", color]}
            duration={5}
          />

          {/* Content Container */}
          <div className="w-full h-full relative z-10 flex flex-col items-center justify-center">
            {/* Background Grid Pattern */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)`,
                backgroundSize: "8px 8px",
                backgroundColor: "#2a2a2a", // Ensure solid background
              }}
            />

            {/* Icon */}
            <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
              <Icon
                className="w-10 h-10 md:w-12 md:h-12 drop-shadow-md"
                style={{
                  color: color,
                  filter: "drop-shadow(2px 2px 0px rgba(0,0,0,1))",
                }}
              />
            </div>

            {/* Label Tag (Pinned to bottom inside frame) */}
            <div className="absolute bottom-1 w-full text-center z-20">
              <span
                className="inline-block px-1 bg-black/50 text-[10px] text-white font-pixel tracking-wider uppercase"
                style={{ color: color }}
              >
                {name}
              </span>
            </div>

            {/* Glare Effect (Sweeping reflection) */}
            <div
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none z-20 animate-shine"
              style={{ backgroundSize: "200% 200%" }}
            />
          </div>
        </div>
      </div>
    </motion.button>
  );
}
