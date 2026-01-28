"use client";

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export function ScrollDown() {
  return (
    <motion.div
      className="absolute bottom-10 left-1/2 -translate-x-1/2 z-50 cursor-pointer"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
        className="flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/70 uppercase tracking-widest">
          Scroll Down
        </span>
        <ChevronDown className="w-6 h-6 text-white" />
      </motion.div>
    </motion.div>
  );
}
