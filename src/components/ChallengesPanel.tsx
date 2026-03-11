"use client";
import { useState } from "react";
import { CHALLENGES, Challenge, CATEGORY_COLORS, getTotalXP, getLevel } from "@/lib/challenges";
import { Badge } from "./ui/Badge";
import { Card } from "./ui/Card";

interface ChallengesPanelProps {
  completedIds: string[];
  onComplete: (id: string) => void;
}

const CATEGORY_LABELS: Record<Challenge["category"], string> = {
  setup: "Setup",
  planning: "Planning",
  execution: "Execution",
  review: "Review",
  team: "Team",
};

const DIFFICULTY_LABELS: Record<Challenge["difficulty"], string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

const DIFFICULTY_COLORS: Record<Challenge["difficulty"], "emerald" | "yellow" | "red"> = {
  easy: "emerald",
  medium: "yellow",
  hard: "red",
};

export function ChallengesPanel({ completedIds, onComplete }: ChallengesPanelProps) {
  const [activeCategory, setActiveCategory] = useState<Challenge["category"] | "all">("all");

  const xp = getTotalXP(completedIds);
  const level = getLevel(xp);
  const xpProgress = ((xp - (level.level > 1 ? getLevel(xp - 1).nextXP : 0)) / level.nextXP) * 100;

  const filtered = activeCategory === "all"
    ? CHALLENGES
    : CHALLENGES.filter((c) => c.category === activeCategory);

  const categories: (Challenge["category"] | "all")[] = ["all", "setup", "planning", "execution", "review", "team"];

  return (
    <div className="space-y-6">
      {/* XP / Level */}
      <Card className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 border-purple-500/30">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-purple-500/30">
            {level.level}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-white">{level.title}</span>
              <span className="text-sm text-purple-300">{xp} XP</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full transition-all duration-700"
                style={{ width: `${Math.min(100, xpProgress)}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {completedIds.length}/{CHALLENGES.length} challenges completed
            </p>
          </div>
        </div>
      </Card>

      {/* Category Filter */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {categories.map((cat) => {
          const count = cat === "all"
            ? CHALLENGES.filter((c) => completedIds.includes(c.id)).length
            : CHALLENGES.filter((c) => c.category === cat && completedIds.includes(c.id)).length;
          const total = cat === "all"
            ? CHALLENGES.length
            : CHALLENGES.filter((c) => c.category === cat).length;

          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-purple-600 text-white"
                  : "bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              {cat === "all" ? "All" : CATEGORY_LABELS[cat as Challenge["category"]]}
              <span className="ml-1.5 opacity-70">{count}/{total}</span>
            </button>
          );
        })}
      </div>

      {/* Challenge List */}
      <div className="space-y-2">
        {filtered.map((challenge) => {
          const done = completedIds.includes(challenge.id);
          return (
            <div
              key={challenge.id}
              className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                done
                  ? "bg-emerald-500/5 border-emerald-500/20 opacity-70"
                  : "bg-slate-800/30 border-slate-700/30 hover:border-purple-500/30"
              }`}
            >
              <button
                onClick={() => !done && onComplete(challenge.id)}
                disabled={done}
                className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-all ${
                  done
                    ? "bg-emerald-500 border-emerald-500"
                    : "border-slate-600 hover:border-purple-400"
                }`}
              >
                {done && (
                  <svg className="w-full h-full text-white p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>

              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${done ? "line-through text-slate-500" : "text-white"}`}>
                  {challenge.title}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">{challenge.description}</p>
                <div className="flex gap-2 mt-1.5">
                  <Badge
                    color={CATEGORY_COLORS[challenge.category] as "cyan" | "blue" | "purple" | "emerald" | "orange"}
                    size="sm"
                  >
                    {CATEGORY_LABELS[challenge.category]}
                  </Badge>
                  <Badge color={DIFFICULTY_COLORS[challenge.difficulty]} size="sm">
                    {DIFFICULTY_LABELS[challenge.difficulty]}
                  </Badge>
                  <Badge color="yellow" size="sm">{challenge.xp} XP</Badge>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
