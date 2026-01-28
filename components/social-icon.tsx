"use client";

import React from "react";
import Link from "next/link";
import { DockIcon } from "@/components/ui/dock";
import { IconType } from "react-icons";

interface SocialIconProps {
  name: string;
  icon: IconType;
  href: string;
  color?: string;
}

export function SocialIcon({
  name,
  icon: Icon,
  href,
  color = "#ffffff",
}: SocialIconProps) {
  return (
    <DockIcon magnification={120} distance={120} size={60}>
      <Link
        href={href}
        className="flex items-center justify-center w-full h-full rounded-full transition-all duration-300 hover:bg-white/10"
        aria-label={name}
      >
        <Icon
          className="w-8 h-8 transition-all duration-300"
          style={{ color }}
        />
      </Link>
    </DockIcon>
  );
}
