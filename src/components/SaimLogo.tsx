import React from "react";

interface SaimLogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  color?: string;
}

export default function SaimLogo({ className = "w-32 h-64", color = "currentColor", ...props }: SaimLogoProps) {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      {/* Outer Capsule - Top Segment */}
      <path
        d="M 40 185 L 40 90 A 60 60 0 0 1 160 90 L 160 185"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Outer Capsule - Bottom Segment */}
      <path
        d="M 160 215 L 160 310 A 60 60 0 0 1 40 310 L 40 215"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Inner Capsule - Top Segment */}
      <path
        d="M 46 185 L 46 90 A 54 54 0 0 1 154 90 L 154 185"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Inner Capsule - Bottom Segment */}
      <path
        d="M 154 215 L 154 310 A 54 54 0 0 1 46 310 L 46 215"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Left Gap Dots */}
      <circle cx="38" cy="198" r="1.5" fill={color} />
      <circle cx="38" cy="202" r="1.5" fill={color} />

      {/* Right Gap Dots */}
      <circle cx="162" cy="198" r="1.5" fill={color} />
      <circle cx="162" cy="202" r="1.5" fill={color} />

      {/* Calligraphic Korean Brand Name Stacked Vertically */}
      <text
        x="100"
        y="148"
        textAnchor="middle"
        fill={color}
        style={{
          fontFamily: "'Cormorant Garamond', 'Noto Serif KR', serif",
          fontSize: "46px",
          fontWeight: 300,
          letterSpacing: "0.05em",
        }}
      >
        사
      </text>
      <text
        x="100"
        y="212"
        textAnchor="middle"
        fill={color}
        style={{
          fontFamily: "'Cormorant Garamond', 'Noto Serif KR', serif",
          fontSize: "46px",
          fontWeight: 300,
          letterSpacing: "0.05em",
        }}
      >
        임
      </text>

      {/* Brand Subtitle - SAIM */}
      <text
        x="103" /* Slightly offset to visually center due to letter-spacing */
        y="255"
        textAnchor="middle"
        fill={color}
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "11px",
          fontWeight: 500,
          letterSpacing: "0.65em",
        }}
      >
        SAIM
      </text>

      {/* Elegant Leafy Twig / Botanical Accents */}
      {/* Central Stem */}
      <path
        d="M 85 330 Q 102 312 120 274"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Leaf 1 - Bottom Left */}
      <path
        d="M 91 324 Q 78 322 74 308 Q 87 312 91 324"
        fill={color}
      />
      {/* Leaf 2 - Mid Left */}
      <path
        d="M 97 314 Q 82 308 78 294 Q 92 299 97 314"
        fill={color}
      />
      {/* Leaf 3 - Top Left */}
      <path
        d="M 103 304 Q 96 284 100 270 Q 107 288 103 304"
        fill={color}
      />
      {/* Leaf 4 - Top Right (Tip) */}
      <path
        d="M 116 284 Q 123 268 135 264 Q 126 280 116 284"
        fill={color}
      />
      {/* Leaf 5 - Mid Right */}
      <path
        d="M 109 298 Q 124 298 131 290 Q 121 288 109 298"
        fill={color}
      />
    </svg>
  );
}
