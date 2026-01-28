"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypingAnimationProps {
  text: string;
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export function TypingAnimation({
  text,
  className,
  typingSpeed = 150,
  deletingSpeed = 80,
  pauseDuration = 1500,
}: TypingAnimationProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        if (displayedText.length < text.length) {
          setDisplayedText(text.substring(0, displayedText.length + 1));
          timer = setTimeout(handleTyping, typingSpeed);
        } else {
          // Finished typing, pause then start deleting
          timer = setTimeout(() => {
            setIsDeleting(true);
            handleTyping();
          }, pauseDuration);
        }
      } else {
        // Deleting
        if (displayedText.length > 0) {
          setDisplayedText(text.substring(0, displayedText.length - 1));
          timer = setTimeout(handleTyping, deletingSpeed);
        } else {
          // Finished deleting, start typing again
          setIsDeleting(false);
          timer = setTimeout(handleTyping, typingSpeed);
        }
      }
    };

    // Initial trigger
    timer = setTimeout(handleTyping, typingSpeed);

    return () => clearTimeout(timer);
  }, [
    displayedText,
    isDeleting,
    text,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
  ]);

  return (
    <div
      className={cn("relative inline-block", className)}
      style={{ fontFamily: "var(--font-pixel)" }}
    >
      {/* Invisible text to reserve space */}
      <span className="invisible whitespace-pre">{text}</span>

      {/* Absolute positioned visible typing text */}
      <span className="absolute top-0 left-0 whitespace-pre">
        {displayedText}
        <span className="animate-pulse cursor-block ml-1 inline-block h-[1em] w-[0.1em] bg-white align-middle" />
      </span>
    </div>
  );
}
