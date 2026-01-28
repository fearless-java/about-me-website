"use client";

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { SpeechBubble } from "@/components/speech-bubble";
import { AuroraText } from "@/components/ui/aurora-text";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiShadcnui,
  SiSolidity,
  SiWalletconnect,
  SiSolana,
  SiReact,
  SiVuedotjs,
  SiNodedotjs,
  SiPython,
  SiGo,
  SiDocker,
  SiKubernetes,
  SiGraphql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiGit,
  SiFigma,
  SiPostman,
  SiVite,
  SiRedux,
  SiHtml5,
  SiCss3,
  SiSass,
  SiJavascript,
  SiRust,
  SiAmazonwebservices,
  SiFirebase,
} from "react-icons/si";
import { BsDatabase } from "react-icons/bs";
import { Settings2 } from "lucide-react";

type TechItem = {
  name: string;
  icon: React.ElementType;
  level: number;
  levelText: string;
  color: string;
  description: string;
};

type TechGroup = {
  title: string;
  items: TechItem[];
};

const techGroups: TechGroup[] = [
  {
    title: "Frontend Frameworks & Libs",
    items: [
      {
        name: "React",
        icon: SiReact,
        level: 9.5,
        levelText: "Master",
        color: "#61DAFB",
        description: "A JavaScript library for building user interfaces.",
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
        level: 9.2,
        levelText: "Expert",
        color: "#ffffff",
        description: "The React Framework for the Web.",
      },
      {
        name: "Vue.js",
        icon: SiVuedotjs,
        level: 8.0,
        levelText: "Advanced",
        color: "#4FC08D",
        description: "The Progressive JavaScript Framework.",
      },
      {
        name: "Redux",
        icon: SiRedux,
        level: 8.5,
        levelText: "Advanced",
        color: "#764ABC",
        description: "A Predictable State Container for JS Apps.",
      },
      {
        name: "Zustand",
        icon: BsDatabase, // Using generic DB icon as fallback or specific if available
        level: 8.2,
        levelText: "Advanced",
        color: "#F59E0B",
        description: "Bear necessities for state management in React.",
      },
    ],
  },
  {
    title: "Languages",
    items: [
      {
        name: "TypeScript",
        icon: SiTypescript,
        level: 9.0,
        levelText: "Expert",
        color: "#3178C6",
        description: "JavaScript with syntax for types.",
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
        level: 9.5,
        levelText: "Master",
        color: "#F7DF1E",
        description:
          "Lightweight, interpreted, or just-in-time compiled programming language.",
      },
      {
        name: "Python",
        icon: SiPython,
        level: 8.0,
        levelText: "Advanced",
        color: "#3776AB",
        description: "A programming language that lets you work quickly.",
      },
      {
        name: "Go",
        icon: SiGo,
        level: 7.5,
        levelText: "Proficient",
        color: "#00ADD8",
        description: "Build simple, secure, scalable systems with Go.",
      },
      {
        name: "Rust",
        icon: SiRust,
        level: 6.5,
        levelText: "Intermediate",
        color: "#DEA584",
        description:
          "A language empowering everyone to build reliable and efficient software.",
      },
      {
        name: "HTML5",
        icon: SiHtml5,
        level: 9.8,
        levelText: "Master",
        color: "#E34F26",
        description:
          "Standard markup language for documents designed to be displayed in a web browser.",
      },
    ],
  },
  {
    title: "Styling",
    items: [
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        level: 9.5,
        levelText: "Master",
        color: "#38B2AC",
        description:
          "Rapidly build modern websites without ever leaving your HTML.",
      },
      {
        name: "CSS3",
        icon: SiCss3,
        level: 9.5,
        levelText: "Master",
        color: "#1572B6",
        description:
          "Style sheet language used for describing the presentation of a document.",
      },
      {
        name: "Sass",
        icon: SiSass,
        level: 9.0,
        levelText: "Expert",
        color: "#CC6699",
        description: "CSS with superpowers.",
      },
      {
        name: "shadcn/ui",
        icon: SiShadcnui,
        level: 9.0,
        levelText: "Expert",
        color: "#e1e1e1",
        description: "Beautifully designed components built with Radix UI.",
      },
    ],
  },
  {
    title: "Backend & Cloud",
    items: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
        level: 8.8,
        levelText: "Expert",
        color: "#339933",
        description:
          "JavaScript runtime built on Chrome's V8 JavaScript engine.",
      },
      {
        name: "Docker",
        icon: SiDocker,
        level: 7.8,
        levelText: "Advanced",
        color: "#2496ED",
        description: "Accelerate how you build, share, and run applications.",
      },
      {
        name: "Kubernetes",
        icon: SiKubernetes,
        level: 7.0,
        levelText: "Proficient",
        color: "#326CE5",
        description:
          "Automating deployment, scaling, and management of containerized applications.",
      },
      {
        name: "AWS",
        icon: SiAmazonwebservices,
        level: 7.5,
        levelText: "Proficient",
        color: "#232F3E",
        description:
          "Reliable, scalable, and inexpensive cloud computing services.",
      },
      {
        name: "Firebase",
        icon: SiFirebase,
        level: 8.5,
        levelText: "Advanced",
        color: "#FFCA28",
        description:
          "Google's mobile platform that helps you quickly develop high-quality apps.",
      },
    ],
  },
  {
    title: "Database",
    items: [
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
        level: 8.5,
        levelText: "Advanced",
        color: "#4169E1",
        description:
          "The World's Most Advanced Open Source Relational Database.",
      },
      {
        name: "MongoDB",
        icon: SiMongodb,
        level: 8.0,
        levelText: "Advanced",
        color: "#47A248",
        description: "The application data platform.",
      },
      {
        name: "Redis",
        icon: SiRedis,
        level: 7.5,
        levelText: "Proficient",
        color: "#DC382D",
        description: "The open source, in-memory data store.",
      },
      {
        name: "GraphQL",
        icon: SiGraphql,
        level: 8.0,
        levelText: "Advanced",
        color: "#E10098",
        description: "A query language for your API.",
      },
    ],
  },
  {
    title: "Web3",
    items: [
      {
        name: "Solidity",
        icon: SiSolidity,
        level: 7.0,
        levelText: "Proficient",
        color: "#363636",
        description:
          "Object-oriented language for implementing smart contracts.",
      },
      {
        name: "Solana",
        icon: SiSolana,
        level: 7.5,
        levelText: "Proficient",
        color: "#14F195",
        description: "High-performance blockchain.",
      },
      {
        name: "Wagmi",
        icon: SiWalletconnect,
        level: 8.5,
        levelText: "Advanced",
        color: "#3B99FC",
        description: "React Hooks for Ethereum.",
      },
    ],
  },
  {
    title: "Tools",
    items: [
      {
        name: "Git",
        icon: SiGit,
        level: 9.0,
        levelText: "Expert",
        color: "#F05032",
        description: "Distributed version control system.",
      },
      {
        name: "Figma",
        icon: SiFigma,
        level: 8.5,
        levelText: "Advanced",
        color: "#F24E1E",
        description: "The collaborative interface design tool.",
      },
      {
        name: "Postman",
        icon: SiPostman,
        level: 9.0,
        levelText: "Expert",
        color: "#FF6C37",
        description: "The Collaboration Platform for API Development.",
      },
      {
        name: "Vite",
        icon: SiVite,
        level: 9.0,
        levelText: "Expert",
        color: "#646CFF",
        description: "Next Generation Frontend Tooling.",
      },
    ],
  },
];

export function TechStack() {
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
  const [triggerRect, setTriggerRect] = useState<DOMRect | null>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleInteractionStart = (
    item: TechItem,
    e:
      | React.MouseEvent<HTMLButtonElement>
      | React.FocusEvent<HTMLButtonElement>,
  ) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setTriggerRect(rect);
    setSelectedTech(item);
  };

  const handleInteractionEnd = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setSelectedTech(null);
    }, 200);
  };

  const handleBubbleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  return (
    <section className="relative w-full py-20 px-6 md:px-12 flex flex-col items-center gap-16 z-10">
      <SpeechBubble
        isOpen={!!selectedTech}
        onClose={() => setSelectedTech(null)}
        onMouseEnter={handleBubbleMouseEnter}
        onMouseLeave={handleInteractionEnd}
        item={selectedTech}
        triggerRect={triggerRect}
      />

      <header className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold tracking-widest font-pixel"
          >
            <AuroraText className="drop-shadow-[3px_3px_0_rgba(255,255,255,0.2)]">
              TECH STACK
            </AuroraText>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-4 text-white/60 font-sans text-sm md:text-base"
        >
          <p>Grouped by category · Hover for details</p>
        </motion.div>
      </header>

      <div className="w-full max-w-6xl flex flex-col gap-12">
        {techGroups.map((group) => (
          <div key={group.title} className="space-y-8">
            {/* Group Title */}
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent origin-right"
              />
              <motion.h3
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl text-white font-pixel tracking-wider text-center px-4"
              >
                {group.title}
              </motion.h3>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent origin-left"
              />
            </div>

            {/* Icons Grid */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-8">
              {group.items.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    onClick={(e) => handleInteractionStart(item, e)}
                    onMouseEnter={(e) => handleInteractionStart(item, e)}
                    onMouseLeave={handleInteractionEnd}
                    onFocus={(e) => handleInteractionStart(item, e)}
                    onBlur={handleInteractionEnd}
                    className="group relative flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors duration-300 w-24 md:w-32"
                  >
                    {/* Icon Container */}
                    <div
                      className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-white/20 group-hover:border-white/30 cursor-pointer shadow-lg backdrop-blur-sm relative z-10"
                      style={{
                        boxShadow: `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 0 20px ${item.color}20`,
                        borderColor: `rgba(255,255,255,0.15)`,
                      }}
                    >
                      <Icon
                        className="w-8 h-8 md:w-10 md:h-10 transition-all duration-300 filter drop-shadow-md group-hover:drop-shadow-lg"
                        style={{
                          color: item.color,
                          filter: `drop-shadow(0 0 5px ${item.color})`,
                        }}
                      />
                    </div>
                    <span className="text-xs md:text-sm text-white/90 font-medium truncate w-full text-center group-hover:text-white transition-colors drop-shadow-sm relative z-10">
                      {item.name}
                    </span>

                    {/* Hover Glow Effect - Enhanced */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        boxShadow: `0 0 40px ${item.color}60, inset 0 0 20px ${item.color}40`,
                        background: `radial-gradient(circle at center, ${item.color}20 0%, transparent 70%)`,
                      }}
                    />

                    {/* Pulsing Ring Effect on Hover */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none animate-pulse"
                      style={{
                        boxShadow: `0 0 15px ${item.color}80`,
                      }}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
