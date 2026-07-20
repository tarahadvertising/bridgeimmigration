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
  const primaryColor = variant === "colored" ? "#011A52" : "#FFFFFF";
  const secondaryColor = variant === "colored" ? "#47516E" : "#FFFFFF";

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Logo SVG from file */}
      <img
        src="/logo.svg"
        alt="Bridge Immigration Logo"
        className="h-full w-auto"
        style={{
          filter: variant === "white" ? "brightness(0) invert(1)" : "none",
        }}
      />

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
