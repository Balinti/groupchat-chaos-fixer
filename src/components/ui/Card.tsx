"use client";
import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = "", hover = false, onClick }: CardProps) {
  return (
    <div
      className={`bg-slate-800/50 border border-purple-500/20 backdrop-blur-sm rounded-xl p-4 ${
        hover
          ? "cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-200 hover:border-purple-500/40"
          : ""
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
