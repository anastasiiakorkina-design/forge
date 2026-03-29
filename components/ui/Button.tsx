"use client";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 cursor-none select-none whitespace-nowrap";

  const sizes = {
    sm: "px-4 py-2 text-xs tracking-[0.05em]",
    md: "px-6 h-12 text-[13px] tracking-[0.05em]",
    lg: "px-8 h-14 text-[13px] tracking-[0.05em]",
  };

  const variants = {
    primary:
      "bg-[var(--accent)] text-black font-semibold hover:brightness-110 active:scale-[0.98]",
    ghost:
      "bg-transparent text-[var(--text-primary)] border border-[var(--border)] hover:border-[rgba(232,255,71,0.3)] hover:bg-[var(--accent-dim)] active:scale-[0.98]",
    outline:
      "bg-transparent text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.98]",
  };

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
