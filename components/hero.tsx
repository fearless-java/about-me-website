"use client";

import { TypingAnimation } from "@/components/ui/typing-animation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollDown } from "@/components/scroll-down";
import Link from "next/link";
import {
  FaDiscord,
  FaTwitter,
  FaTelegram,
  FaGoogle,
  FaGithub,
} from "react-icons/fa";

export function Hero() {
  const socialLinks = [
    { name: "Discord", icon: FaDiscord, href: "#", color: "#5865F2" },
    { name: "Twitter", icon: FaTwitter, href: "#", color: "#1DA1F2" },
    { name: "Telegram", icon: FaTelegram, href: "#", color: "#0088cc" },
    { name: "Gmail", icon: FaGoogle, href: "#", color: "#EA4335" },
    { name: "GitHub", icon: FaGithub, href: "#", color: "#ffffff" },
  ];

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Main Content Container */}
      <div className="relative z-10 h-full max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-center md:justify-between px-6 md:px-12 gap-8 md:gap-16">
        {/* Left: Text Content */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 max-w-2xl w-full">
          <div className="font-normal text-white tracking-tighter [text-shadow:0_0_10px_rgba(255,255,255,0.8),0_0_20px_rgba(255,255,255,0.4)] flex items-center md:items-start justify-center md:justify-start">
            <TypingAnimation
              className="text-2xl md:text-4xl lg:text-6xl text-white block"
              text="HI, i'm ZHUO"
            />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl text-white font-bold tracking-wide">
              Web3 Frontend Developer
            </h2>
            <p className="text-base md:text-lg text-white/80 max-w-lg leading-relaxed">
              关于我的简短介绍，我是一名web3前端开发者。
              <br className="hidden md:block" />
              热衷于构建去中心化应用和探索区块链技术。
            </p>

            {/* Social Media Links - Integrated directly below paragraph */}
            <div className="flex items-center gap-7 pt-6">
              {socialLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-center w-12 h-12 transition-all duration-300 hover:scale-125"
                  aria-label={item.name}
                >
                  <div className="absolute inset-0 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <item.icon
                    className="w-8 h-8 transition-colors duration-300 relative z-10"
                    style={{ color: item.color }}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right: User Avatar */}
        <div className="flex-shrink-0 mb-8 md:mb-0">
          <Avatar className="h-48 w-48 md:h-72 md:w-72 lg:h-80 lg:w-80 border-4 border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.3)] transition-transform hover:scale-105 duration-500">
            <AvatarImage
              src="/q5SMRQoX_400x400.jpg"
              alt="ZHUO"
              className="object-cover"
            />
            <AvatarFallback className="text-4xl font-bold bg-black text-white">
              ZO
            </AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <ScrollDown />
    </section>
  );
}
