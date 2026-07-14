import React from "react";

interface SectionBackgroundProps {
  imageUrl?: string;
  opacity?: number;
}

export default function SectionBackground({ imageUrl, opacity = 0.15 }: SectionBackgroundProps) {
  if (!imageUrl) return null;

  return (
    <div 
      id="hero-section-background"
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0"
    >
      <img
        src={imageUrl}
        alt="Saim Section Background"
        className="w-full h-full object-cover select-none transition-opacity duration-300"
        style={{ opacity }}
        referrerPolicy="no-referrer"
      />
      {/* Soft radial overlay gradient to keep text readable against background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f9f8f5]/10 via-transparent to-[#f9f8f5]/40" />
    </div>
  );
}
