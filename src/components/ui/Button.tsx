import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "beige" | "outlineLight";
  size?: "sm" | "md" | "lg";
  href?: string;
  isLoading?: boolean;
  withArrow?: boolean;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  isLoading,
  withArrow = false,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-none select-none uppercase text-xs";

  const variants = {
    primary:
      "bg-rockwell-forest text-rockwell-alabaster hover:bg-rockwell-forest-light focus:ring-rockwell-forest",
    secondary:
      "bg-rockwell-slate text-rockwell-alabaster hover:bg-rockwell-forest-dark focus:ring-rockwell-slate",
    outline:
      "border border-rockwell-forest/30 text-rockwell-forest hover:bg-rockwell-forest/5 focus:ring-rockwell-forest",
    outlineLight:
      "border border-white/20 text-rockwell-alabaster hover:bg-white/5 focus:ring-white",
    ghost:
      "text-rockwell-forest hover:bg-rockwell-forest/5 focus:ring-rockwell-forest",
    beige:
      "bg-rockwell-sand text-rockwell-slate hover:bg-rockwell-sand-light focus:ring-rockwell-sand",
  };

  const sizes = {
    sm: "px-4 py-2.5 gap-1.5",
    md: "px-6 py-3.5 gap-2",
    lg: "px-8 py-4.5 gap-2.5",
  };

  const content = (
    <>
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
      {withArrow && !isLoading && (
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  const mergedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} group ${className}`;

  if (href) {
    return (
      <Link href={href} className={mergedClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button
      disabled={disabled || isLoading}
      className={mergedClassName}
      {...props}
    >
      {content}
    </button>
  );
}
