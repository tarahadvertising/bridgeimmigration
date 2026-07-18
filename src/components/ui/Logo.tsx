import React from "react";

interface LogoProps {
  className?: string;
  variant?: "colored" | "white";
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = "h-12",
  variant = "colored",
  showText = true,
}) => {
  const primaryColor = variant === "colored" ? "#2E395B" : "#FFFFFF";
  const secondaryColor = variant === "colored" ? "#A8CF38" : "#FFFFFF";

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Icon part - Recreating the Bridge Immigration Emblem */}
      <svg
        viewBox="0 0 500 500"
        className="h-full w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Bridge Immigration Logo"
      >
        {/* The large stylized B-shape */}
        {/* Top segment of B (Deep Navy) */}
        <path
          d="M170 80 H310 C375 80 410 115 410 170 C410 215 385 245 345 255 L350 258 C400 270 425 310 425 365 C425 435 375 470 300 470 H170 V80 Z"
          fill={primaryColor}
        />
        
        {/* Inner Bridge Arch cutout cutout with Bridge Green background */}
        {/* We place the green circle/oval representing the bridge pathway at the bottom part */}
        <path
          d="M210 215 C210 180 340 180 340 230 C340 330 200 300 200 420 C200 460 380 460 380 390 C380 320 210 320 210 215 Z"
          fill="none"
        />

        {/* Let's draw a beautiful visual representing the green bridge icon over the B:
            The emblem in the attachment consists of:
            - A top blue part which is a curved 'P' or 'B' top,
            - An elegant white sweeping highway path cutting through,
            - A bottom green circle or oval with a couple of vertical pillars.
            Let's draw this exact shape perfectly.
        */}
        {/* The green background circle in the lower portion */}
        <path
          d="M 180,260 C 180,260 210,230 270,230 C 330,230 400,260 400,320 C 400,380 330,420 270,420 C 210,420 180,380 180,320 Z"
          fill={secondaryColor}
        />
        
        {/* The top navy part of the B/P shape overlapping */}
        <path
          d="M 170,80 H 310 C 375,80 410,115 410,170 C 410,225 360,260 300,260 H 170 V 80 Z"
          fill={primaryColor}
        />

        {/* The sweeping white bridge road/pathway */}
        <path
          d="M 170,260 C 210,260 250,220 310,220 C 370,220 410,260 410,260 C 410,260 370,235 310,235 C 250,235 210,275 170,275 Z"
          fill="#FFFFFF"
        />

        {/* Inside the green circle, there are some vertical white pillars/arches showing a suspension bridge */}
        <path
          d="M 285,260 V 390"
          stroke="#FFFFFF"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M 325,265 V 375"
          stroke="#FFFFFF"
          strokeWidth="18"
          strokeLinecap="round"
        />
        
        {/* A second white sweeping lane to show perspective */}
        <path
          d="M 170,290 C 220,290 260,250 310,250 C 360,250 400,280 400,280 C 400,280 360,260 310,260 C 260,260 220,305 170,305 Z"
          fill="#FFFFFF"
        />
      </svg>

      {showText && (
        <div className="flex flex-col justify-center leading-none">
          <span
            className="font-sans font-bold tracking-wider text-xl uppercase transition-colors"
            style={{ color: primaryColor }}
          >
            Bridge
          </span>
          <span
            className="font-sans font-medium tracking-[0.2em] text-xs uppercase mt-0.5 transition-colors"
            style={{ color: secondaryColor }}
          >
            Immigration
          </span>
        </div>
      )}
    </div>
  );
};
