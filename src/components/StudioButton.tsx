"use client";

import { ArrowRight } from "lucide-react";
import { MagneticButton } from "motion-brew/magnetic-button";

export function StudioButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <MagneticButton
      href={href}
      strength={0.08}
      labelStrength={0.04}
      spotlight={false}
      className="studio-button h-12 rounded-[10px] bg-ink px-5 text-[15px] text-paper shadow-none hover:bg-[#35302a]"
    >
      {children}
      <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
    </MagneticButton>
  );
}
