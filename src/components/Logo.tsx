import React from "react";

interface LogoProps {
  variant?: "horizontal" | "stacked" | "icon";
  className?: string;
  light?: boolean;
}

export default function Logo({
  variant = "horizontal",
  className = "",
  light = false,
}: LogoProps) {
  const iconColorForest = light ? "currentColor" : "#2C362B";
  const iconColorSand = light ? "rgba(255,255,255,0.6)" : "#EAE3D2";
  const textColorMain = light ? "#F9F8F6" : "#222222";
  const textColorSub = light ? "#EAE3D2" : "#555555";

  const logoIcon = (
    <svg
      width="40"
      height="40"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 hover:scale-105"
    >
      {/* Top/Left Forest Green Segments */}
      <path
        d="M20 35 L45 10 L60 10 L35 35 Z"
        fill={iconColorForest}
      />
      <path
        d="M15 50 L40 25 L55 25 L30 50 Z"
        fill={iconColorForest}
      />
      <path
        d="M20 65 L45 40 L60 40 L35 65 Z"
        fill={iconColorForest}
      />

      {/* Bottom/Right Champagne Sand Segments */}
      <path
        d="M40 60 L65 35 L80 35 L55 60 Z"
        fill={iconColorSand}
      />
      <path
        d="M45 75 L70 50 L85 50 L60 75 Z"
        fill={iconColorSand}
      />
      <path
        d="M40 90 L65 65 L80 65 L55 90 Z"
        fill={iconColorSand}
      />
    </svg>
  );

  if (variant === "icon") {
    return <div className={`inline-flex ${className}`}>{logoIcon}</div>;
  }

  if (variant === "stacked") {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        {logoIcon}
        <div className="mt-3 select-none">
          <div
            className="font-sans text-xl font-semibold tracking-[0.25em] leading-none"
            style={{ color: textColorMain }}
          >
            ROCKWELL
          </div>
          <div
            className="font-sans text-[0.7rem] font-light tracking-[0.45em] mt-1.5 uppercase"
            style={{ color: textColorSub }}
          >
            PARTNERS
          </div>
          <div
            className="text-[0.45rem] tracking-[0.25em] mt-2 uppercase opacity-60 font-semibold"
            style={{ color: textColorMain }}
          >
            OPERATIONS • PEOPLE • PERFORMANCE
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {logoIcon}
      <div className="select-none leading-none border-l border-neutral-200/50 pl-3.5">
        <div
          className="font-sans text-xl font-bold tracking-[0.18em]"
          style={{ color: textColorMain }}
        >
          ROCKWELL
        </div>
        <div
          className="font-sans text-[0.65rem] font-normal tracking-[0.4em] mt-1 uppercase"
          style={{ color: textColorSub }}
        >
          PARTNERS
        </div>
      </div>
    </div>
  );
}
