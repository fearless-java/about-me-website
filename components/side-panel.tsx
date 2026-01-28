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

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  item: TechItem | null;
  side: "left" | "right";
}

export function SidePanel({ isOpen, onClose, item, side }: SidePanelProps) {
  if (!item) return null;

  const Icon = item.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: side === "left" ? "-100%" : "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: side === "left" ? "-100%" : "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={cn(
              "fixed top-4 bottom-4 z-50 w-full max-w-sm bg-[#FFF9FA] shadow-2xl overflow-hidden rounded-3xl border-4 border-[#FFB5C2]",
              side === "left" ? "left-4" : "right-4"
            )}
          >
            {/* Header Background */}
            <div 
              className="absolute top-0 left-0 right-0 h-32 bg-[#FFB5C2]/30"
              style={{
                borderBottomLeftRadius: "50% 20%",
                borderBottomRightRadius: "50% 20%",
              }}
            />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/50 hover:bg-white text-[#FF8FA3] transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Content Container */}
            <div className="relative h-full flex flex-col p-6 pt-12 overflow-y-auto">
              
              {/* Icon Bubble */}
              <div className="self-center mb-6 relative">
                <div 
                  className="w-24 h-24 rounded-full bg-white flex items-center justify-center shadow-lg border-4 border-white"
                >
                  <Icon 
                    className="w-12 h-12" 
                    style={{ color: item.color }} 
                  />
                </div>
                {/* Cute Decor */}
                <div className="absolute -top-2 -right-2 text-2xl animate-bounce">✨</div>
              </div>

              {/* Title & Level */}
              <div className="text-center mb-8 space-y-2">
                <h2 className="text-2xl font-bold text-[#5D576B] font-pixel">
                  {item.name}
                </h2>
                <div className="inline-block px-4 py-1 rounded-full bg-[#B5DEFF]/30 text-[#5D576B] text-sm font-bold border border-[#B5DEFF]">
                  {item.levelText} (Lv.{item.level})
                </div>
              </div>

              {/* Description Box */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#FFF5BA] mb-6 relative">
                <div className="absolute -top-3 left-6 px-2 bg-white text-xs font-bold text-[#FFB5C2]">
                  ABOUT
                </div>
                <p className="text-[#5D576B] leading-relaxed text-sm">
                  {item.description}
                </p>
              </div>

              {/* Stats / Attributes */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-[#5D576B] px-2">ATTRIBUTES</h3>
                
                {/* Progress Bar */}
                <div className="bg-white p-4 rounded-2xl border border-[#B5DEFF]/50 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-[#5D576B]/70">
                    <span>MASTERY</span>
                    <span>{item.level * 10}%</span>
                  </div>
                  <div className="h-3 w-full bg-[#B5DEFF]/20 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.level * 10}%` }}
                      transition={{ delay: 0.3, duration: 1 }}
                      className="h-full rounded-full bg-[#B5DEFF]"
                    />
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {["Fast", "Scalable", "Modern"].map((tag, i) => (
                    <span 
                      key={tag}
                      className="px-3 py-1 rounded-xl bg-[#FFF5BA] text-[#5D576B] text-xs font-bold"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Decor */}
              <div className="mt-auto pt-8 flex justify-center opacity-50">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#FFB5C2]" />
                  <div className="w-2 h-2 rounded-full bg-[#B5DEFF]" />
                  <div className="w-2 h-2 rounded-full bg-[#FFF5BA]" />
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
