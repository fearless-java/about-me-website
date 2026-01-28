"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface PixelTooltipProps {
  name: string;
  level: string; // e.g. "Master", "Expert", "Advanced"
  score: number; // 0-10
  description: string;
  visible: boolean;
  color: string;
  className?: string;
  style?: React.CSSProperties;
}

export function PixelTooltip({
  name,
  level,
  score,
  description,
  visible,
  color,
  className,
  style,
}: PixelTooltipProps) {
  const [typedText, setTypedText] = useState("");
  const fullText = `${name} - ${level}`;
  
  // Reset typing when visibility changes or content changes
  useEffect(() => {
    if (visible) {
      setTypedText("");
      let i = 0;
      const timer = setInterval(() => {
        if (i < fullText.length) {
          setTypedText((prev) => prev + fullText.charAt(i));
          i++;
        } else {
          clearInterval(timer);
        }
      }, 30);
      return () => clearInterval(timer);
    } else {
      setTypedText("");
    }
  }, [visible, fullText]);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "absolute z-50 pointer-events-none transform -translate-x-1/2 bottom-full mb-4 w-64",
        className
      )}
      style={style}
    >
      {/* Pixel Dialog Box Structure */}
      <div className="relative">
        {/* Main Box Background */}
        <div 
          className="bg-[#2a2a2a] border-4 p-4 relative"
          style={{
            borderColor: color,
            boxShadow: `
              -4px 0 0 0 #000,
              4px 0 0 0 #000,
              0 -4px 0 0 #000,
              0 4px 0 0 #000,
              8px 8px 0 0 rgba(0,0,0,0.5)
            `
          }}
        >
          {/* Decorative Corner Pixels */}
          <div className="absolute top-1 left-1 w-1 h-1 bg-white/20" />
          <div className="absolute top-1 right-1 w-1 h-1 bg-white/20" />
          <div className="absolute bottom-1 left-1 w-1 h-1 bg-white/20" />
          <div className="absolute bottom-1 right-1 w-1 h-1 bg-white/20" />

          {/* Content */}
          <div className="flex flex-col gap-3 font-pixel">
            {/* Header / Typing Text */}
            <div className="text-white text-sm tracking-widest border-b-2 border-dashed pb-2 border-white/20 min-h-[1.5em]">
              <span style={{ color }}>{typedText}</span>
              <span className="animate-pulse inline-block w-2 h-4 bg-white/50 align-middle ml-1" />
            </div>

            {/* Description */}
            <p className="text-xs text-white/70 font-sans leading-relaxed">
              {description}
            </p>

            {/* Stats Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-white/50 uppercase">
                <span>PROFICIENCY</span>
                <span>{score}/10</span>
              </div>
              <div className="h-2 w-full bg-black/50 p-[1px] border border-white/10">
                <div 
                  className="h-full relative overflow-hidden"
                  style={{ width: `${(score / 10) * 100}%`, backgroundColor: color }}
                >
                  <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAIklEQVQIW2NkQAKrVq36zwjjgzjwqgOx4Wy4IsyDYZEBABwCNClx76ceAAAAAElFTkSuQmCC')] opacity-30" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dialog Triangle Pointer */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 top-full mt-[2px] w-4 h-4 flex flex-col items-center"
        >
          <div className="w-4 h-1 bg-black" />
          <div className="w-2 h-1 bg-black" />
          <div className="w-1 h-1 bg-black" />
          {/* Inner color */}
          <div className="absolute top-0 w-2 h-1" style={{ backgroundColor: color }} />
        </div>
      </div>
    </div>
  );
}
