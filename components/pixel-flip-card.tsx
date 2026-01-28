"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { MagicCard } from "@/components/ui/magic-card";
import { cn } from "@/lib/utils";

import { PixelStars } from "@/components/pixel-stars";

interface PixelFlipCardProps {
  icon: React.ElementType;
  name: string;
  description: string;
  proficiency?: number;
  colorHex?: string;
  borderColor?: string;
  className?: string;
}

export function PixelFlipCard({
  icon: Icon,
  name,
  description,
  proficiency,
  colorHex = "#FFFFFF",
  borderColor = "#FFFFFF",
  className,
}: PixelFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleFlip = () => {
    if (!isAnimating) {
      setIsFlipped(!isFlipped);
      setIsAnimating(true);
    }
  };

  return (
    <div
      className={cn(
        "relative w-full aspect-square cursor-pointer perspective-1000",
        className,
      )}
      onClick={handleFlip}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        onAnimationComplete={() => setIsAnimating(false)}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front Side */}
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: "hidden" }}
        >
          <MagicCard
            className="w-full h-full flex flex-col items-center justify-center bg-black transition-all duration-200"
            style={{
              borderWidth: "4px",
              borderColor: borderColor,
              boxShadow: `4px 4px 0px 0px ${borderColor}33`, // 33 is approx 20% opacity in hex
            }}
            gradientColor={colorHex}
            gradientOpacity={0.2}
          >
            <div className="absolute top-3 right-3">
              <PixelStars rating={proficiency || 0} />
            </div>

            <div className="flex flex-col items-center gap-4 p-6 text-center">
              <Icon
                className="w-20 h-20 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                style={{ color: colorHex }}
              />
              {/* Name removed as requested for front side */}
            </div>
          </MagicCard>
        </div>

        {/* Back Side */}
        <div
          className="absolute inset-0"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <MagicCard
            className="w-full h-full flex flex-col items-center justify-center bg-zinc-900"
            style={{
              borderWidth: "4px",
              borderColor: borderColor,
              boxShadow: `4px 4px 0px 0px ${borderColor}33`,
            }}
            gradientColor={colorHex}
            gradientOpacity={0.2}
          >
            <div className="flex flex-col items-center gap-4 p-6 text-center h-full justify-center">
              <h4
                className="text-lg font-bold mb-2 font-pixel"
                style={{ color: colorHex }}
              >
                {name}
              </h4>
              <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans">
                {description}
              </p>
              {proficiency && (
                <div className="w-full mt-4">
                  <div className="flex justify-between text-xs text-white/60 mb-1">
                    <span>Proficiency</span>
                    <span>{proficiency}/10</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full"
                      style={{
                        width: `${proficiency * 10}%`,
                        backgroundColor: colorHex,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </MagicCard>
        </div>
      </motion.div>
    </div>
  );
}
