"use client";

import React from "react";
import { Dock } from "@/components/ui/dock";
import { SocialIcon } from "@/components/social-icon";
import {
  FaDiscord,
  FaTwitter,
  FaTelegram,
  FaGoogle,
  FaGithub,
} from "react-icons/fa";

export function SocialLinks() {
  const socialLinks = [
    {
      name: "Discord",
      icon: FaDiscord,
      href: "#", // Placeholder
      color: "#5865F2",
    },
    {
      name: "Twitter",
      icon: FaTwitter,
      href: "#", // Placeholder
      color: "#1DA1F2",
    },
    {
      name: "Telegram",
      icon: FaTelegram,
      href: "#", // Placeholder
      color: "#0088cc",
    },
    {
      name: "Gmail",
      icon: FaGoogle,
      href: "#", // Placeholder
      color: "#EA4335",
    },
    {
      name: "GitHub",
      icon: FaGithub,
      href: "#", // Placeholder
      color: "#ffffff",
    },
  ];

  return (
    <div className="fixed top-6 w-full z-50">
      {/* 
        Dock is used here for the physics/magnification context, 
        but we remove all visual styling (bg, border) to make it look like free-floating icons.
      */}
      <Dock
        direction="middle"
        className="bg-transparent border-none p-0 gap-16 justify-center w-full max-w-full"
      >
        {socialLinks.map((item) => (
          <SocialIcon
            key={item.name}
            name={item.name}
            icon={item.icon}
            href={item.href}
            color={item.color}
          />
        ))}
      </Dock>
    </div>
  );
}
