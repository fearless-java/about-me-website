"use client";

import { TypingAnimation } from "@/components/ui/typing-animation";
import { SocialLinks } from "@/components/social-links";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/Gemini_Generated_Image_yoly3nyoly3nyoly.png')",
        }}
      >
        {/* Overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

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

      {/* Social Media Links (Floating Icons) */}
      <SocialLinks />
    </section>
  );
}
