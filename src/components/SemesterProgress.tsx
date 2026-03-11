"use client";
import { Badge } from "./ui/Badge";

interface SemesterProgressProps {
  startDate?: string; // ISO date string
  currentWeek?: number;
}

const WEEK_MILESTONES: Record<number, { title: string; description: string }> = {
  1: { title: "Project Launch", description: "Set up project, define scope" },
  2: { title: "First Sprint", description: "Identify stakeholders, initial decisions" },
  3: { title: "Momentum", description: "First check-in complete, items flowing" },
  4: { title: "Mid-Sprint Review", description: "Halfway check — assess blockers" },
  5: { title: "Execution Push", description: "Close priority items" },
  6: { title: "Integration Sprint", description: "Tie together workstreams" },
  7: { title: "Final Stretch", description: "Wrap up, document decisions" },
  8: { title: "Semester Complete", description: "Review, retrospective, celebrate" },
};

export function SemesterProgress({ startDate, currentWeek }: SemesterProgressProps) {
  const start = startDate ? new Date(startDate) : new Date();
  const now = new Date();
  const weekNumber = currentWeek || Math.min(8, Math.max(1, Math.ceil((now.getTime() - start.getTime()) / (7 * 24 * 60 * 60 * 1000)) + 1));
  const progress = Math.min(100, ((weekNumber - 1) / 7) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">8-Week Semester Sprint</h3>
        <Badge color="purple">Week {weekNumber} of 8</Badge>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span>Start</span>
          <span>{Math.round(progress)}% complete</span>
          <span>End</span>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-purple-500 via-violet-500 to-cyan-500 rounded-full transition-all duration-700"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Week milestones */}
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: 8 }, (_, i) => i + 1).map((week) => {
          const milestone = WEEK_MILESTONES[week];
          const isPast = week < weekNumber;
          const isCurrent = week === weekNumber;

          return (
            <div
              key={week}
              className={`relative p-3 rounded-xl border text-center transition-all ${
                isCurrent
                  ? "bg-purple-500/20 border-purple-500/40"
                  : isPast
                  ? "bg-emerald-500/10 border-emerald-500/20"
                  : "bg-slate-800/30 border-slate-700/30 opacity-50"
              }`}
            >
              <div className={`w-7 h-7 rounded-full mx-auto mb-1 flex items-center justify-center text-xs font-bold ${
                isCurrent
                  ? "bg-purple-500 text-white"
                  : isPast
                  ? "bg-emerald-500 text-white"
                  : "bg-slate-700 text-slate-400"
              }`}>
                {isPast ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : week}
              </div>
              <p className={`text-xs font-medium leading-tight ${isCurrent ? "text-purple-300" : isPast ? "text-emerald-300" : "text-slate-500"}`}>
                {milestone.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Current week description */}
      <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-3">
        <p className="text-sm font-medium text-purple-300">
          Week {weekNumber}: {WEEK_MILESTONES[weekNumber]?.title}
        </p>
        <p className="text-xs text-slate-400 mt-0.5">
          {WEEK_MILESTONES[weekNumber]?.description}
        </p>
      </div>
    </div>
  );
}
