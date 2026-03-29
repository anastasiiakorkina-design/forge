import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
}

export default function Card({ children, className = "", hover = false, style }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] ${
        hover ? "card-hover" : ""
      } ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
