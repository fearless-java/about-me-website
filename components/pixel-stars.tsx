"use client";

import { cn } from "@/lib/utils";

interface PixelStarsProps {
  rating: number; // 0 to 10
  className?: string;
}

export function PixelStars({ rating, className }: PixelStarsProps) {
  // Convert 10-point rating to 5 stars (e.g. 9.2 -> 4.6 stars)
  const starCount = 5;
  const normalizedRating = Math.min(Math.max(rating, 0), 10) / 2;
  
  return (
    <div className={cn("flex gap-1", className)}>
      {Array.from({ length: starCount }).map((_, i) => {
        const fillAmount = Math.max(0, Math.min(1, normalizedRating - i));
        
        return (
          <div key={i} className="relative w-4 h-4">
            {/* Empty Star (Background) */}
            <svg 
              viewBox="0 0 24 24" 
              className="w-full h-full text-white/20"
              fill="currentColor"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            
            {/* Filled Star (Foreground) - Pixelated style via clip-path or masking isn't easy with SVG, 
                so we use a solid yellow star overlaid with width percentage */}
            <div 
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fillAmount * 100}%` }}
            >
              <svg 
                viewBox="0 0 24 24" 
                className="w-4 h-4 text-yellow-400 drop-shadow-[0_2px_0_rgba(0,0,0,0.5)]"
                fill="currentColor"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
}
