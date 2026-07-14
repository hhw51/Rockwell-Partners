import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "beige";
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
    "inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-sm select-none";

  const variants = {
    primary:
      "bg-rockwell-green text-rockwell-cream hover:bg-rockwell-green-light shadow-sm focus:ring-rockwell-green",
    secondary:
      "bg-rockwell-charcoal text-rockwell-cream hover:bg-rockwell-offblack focus:ring-rockwell-charcoal",
    outline:
      "border border-rockwell-green/20 text-rockwell-green hover:bg-rockwell-green/5 hover:border-rockwell-green/50 focus:ring-rockwell-green",
    ghost:
      "text-rockwell-green hover:bg-rockwell-green/5 focus:ring-rockwell-green",
    beige:
      "bg-rockwell-beige text-rockwell-charcoal hover:bg-rockwell-beige-light focus:ring-rockwell-beige",
  };

  const sizes = {
    sm: "text-xs px-4 py-2 gap-1.5",
    md: "text-sm px-6 py-3 gap-2",
    lg: "text-base px-8 py-4 gap-2.5",
  };

  const content = (
    <>
      {isLoading ? (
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
      ) : null}
      {children}
      {withArrow && !isLoading && (
        <ArrowUpRight className="w-4 height-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
