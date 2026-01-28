"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TechItem {
  name: string;
  icon: React.ElementType;
  level: number;
  levelText: string;
  color: string;
  description: string;
}

interface SpeechBubbleProps {
  isOpen: boolean;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  item: TechItem | null;
  triggerRect?: DOMRect | null; // Position of the clicked icon
}

export function SpeechBubble({
  isOpen,
  onClose,
  onMouseEnter,
  onMouseLeave,
  item,
  triggerRect,
}: SpeechBubbleProps) {
  if (!item || !triggerRect) return null;

  // Calculate position: Center above the icon generally, but responsive logic needed
  // Ideally, we want a fixed horizontal bubble that points to the icon
  // For simplicity in this iteration, let's center it horizontally on screen or relative to container,
  // pointing to the icon if possible, or just a nice centered modal with a tail visual.

  // Actually, to make it look like a speech bubble coming from the icon:
  // We'll position it strictly above the icon if space permits, or below.
  // Given the requirement "horizontal rectangle" and "classic bubble tail".

  // Let's compute simple positioning.
  const bubbleWidth = 320; // max-w-sm roughly
  const bubbleHeight = 200; // Estimate

  // Center horizontally relative to icon
  let left = triggerRect.left + triggerRect.width / 2 - bubbleWidth / 2;

  // Horizontal boundary checks
  if (typeof window !== "undefined") {
    if (left < 10) left = 10;
    if (left + bubbleWidth > window.innerWidth - 10)
      left = window.innerWidth - bubbleWidth - 10;
  }

  // Vertical position logic
  // Use bottom positioning when showing above, and top positioning when showing below
  // This avoids needing to know the exact height of the bubble
  let top: number | undefined;
  let bottom: number | undefined;
  let isAbove = true;
  const gap = 20;

  if (typeof window !== "undefined") {
    // Check if there's enough space above
    // We estimate bubble height loosely for the decision, but positioning will be exact
    const spaceAbove = triggerRect.top;
    const spaceBelow = window.innerHeight - triggerRect.bottom;
    const estimatedHeight = 250; // generous estimate

    if (spaceAbove < estimatedHeight && spaceBelow > spaceAbove) {
      // Not enough space above, but more space below -> flip to below
      isAbove = false;
      top = triggerRect.bottom + gap;
    } else {
      // Default to above
      isAbove = true;
      bottom = window.innerHeight - triggerRect.top + gap;
    }
  }

  // Calculate tail horizontal position relative to the bubble
  // trigger center relative to screen - bubble left
  const tailLeft = triggerRect.left + triggerRect.width / 2 - left;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Bubble Container - using fixed positioning based on calculated rect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: isAbove ? 10 : -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: isAbove ? 10 : -10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            style={{
              position: "fixed",
              top: top,
              bottom: bottom,
              left: left,
              width: bubbleWidth,
              zIndex: 50,
            }}
            className="bg-white rounded-2xl shadow-2xl p-0 border border-white/20 filter drop-shadow-xl"
          >
            {/* The Tail */}
            <div
              className={cn(
                "absolute w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent",
                isAbove
                  ? "border-t-[12px] border-t-white -bottom-3"
                  : "border-b-[12px] border-b-white -top-3",
              )}
              style={{ left: tailLeft - 10 }} // Center the 20px wide tail
            />

            {/* Content */}
            <div className="relative overflow-hidden rounded-2xl bg-white/95 backdrop-blur-sm">
              {/* Header Stripe */}
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: item.color }}
              />

              <button
                onClick={onClose}
                className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 text-gray-400 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="p-5 flex gap-4">
                {/* Icon Side */}
                <div className="shrink-0">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center shadow-inner"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <item.icon
                      className="w-8 h-8"
                      style={{ color: item.color }}
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-800 font-sans tracking-tight">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider"
                      style={{
                        backgroundColor: `${item.color}20`,
                        color: item.color,
                      }}
                    >
                      {item.levelText}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">
                      LVL.{item.level}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom decorative stats bar */}
              <div className="bg-gray-50 px-5 py-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                <span>Proficiency</span>
                <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.level * 10}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
