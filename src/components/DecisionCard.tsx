"use client";
import { Decision } from "@/lib/localStore";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

interface DecisionCardProps {
  decision: Decision;
  onDelete: (id: string) => void;
}

const TAG_COLORS: Record<Decision["tag"], "red" | "yellow" | "emerald" | "purple"> = {
  MUST: "red",
  SHOULD: "yellow",
  COULD: "emerald",
  decision: "purple",
};

export function DecisionCard({ decision, onDelete }: DecisionCardProps) {
  return (
    <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-4 transition-all duration-200 hover:border-purple-500/30">
      <div className="flex items-start gap-3">
        <div className={`w-2 h-2 rounded-full flex-shrink-0 mt-2 ${
          decision.tag === "MUST" ? "bg-red-400" :
          decision.tag === "SHOULD" ? "bg-yellow-400" :
          decision.tag === "COULD" ? "bg-emerald-400" :
          "bg-purple-400"
        }`} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Badge color={TAG_COLORS[decision.tag]} size="sm">
              {decision.tag === "decision" ? "DECISION" : decision.tag}
            </Badge>
          </div>

          <p className="text-sm font-medium text-white mb-1">{decision.title}</p>
          {decision.description && (
            <p className="text-xs text-slate-400 mb-2">{decision.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            {decision.madeBy && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {decision.madeBy}
              </span>
            )}
            {decision.date && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date(decision.date).toLocaleDateString()}
              </span>
            )}
            {decision.source && (
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {decision.sourceLink ? (
                  <a href={decision.sourceLink} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
                    {decision.source}
                  </a>
                ) : (
                  decision.source
                )}
              </span>
            )}
          </div>
        </div>

        <Button variant="ghost" size="sm" onClick={() => onDelete(decision.id)} className="text-slate-600 hover:text-red-400 p-1 flex-shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
