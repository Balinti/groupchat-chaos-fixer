"use client";
import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  color?: "purple" | "cyan" | "emerald" | "orange" | "red" | "blue" | "yellow" | "slate";
  size?: "sm" | "md";
}

export function Badge({ children, color = "purple", size = "sm" }: BadgeProps) {
  const colors = {
    purple: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    cyan: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    orange: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    red: "bg-red-500/20 text-red-300 border-red-500/30",
    blue: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    yellow: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    slate: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  };

  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-full border ${colors[color]} ${sizes[size]}`}
    >
      {children}
    </span>
  );
}
