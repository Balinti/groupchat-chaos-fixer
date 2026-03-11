"use client";
import { ActionItem } from "@/lib/localStore";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

interface ActionItemCardProps {
  item: ActionItem;
  onStatusChange: (id: string, status: ActionItem["status"]) => void;
  onDelete: (id: string) => void;
}

const STATUS_COLORS: Record<ActionItem["status"], "orange" | "blue" | "emerald"> = {
  open: "orange",
  "in-progress": "blue",
  done: "emerald",
};

const STATUS_LABELS: Record<ActionItem["status"], string> = {
  open: "Open",
  "in-progress": "In Progress",
  done: "Done",
};

export function ActionItemCard({ item, onStatusChange, onDelete }: ActionItemCardProps) {
  const nextStatus: Record<ActionItem["status"], ActionItem["status"]> = {
    open: "in-progress",
    "in-progress": "done",
    done: "open",
  };

  const isOverdue =
    item.dueDate &&
    item.status !== "done" &&
    new Date(item.dueDate) < new Date();

  return (
    <div className={`bg-slate-800/40 border rounded-xl p-4 transition-all duration-200 hover:border-purple-500/30 hover:shadow-md hover:shadow-purple-500/10 ${item.status === "done" ? "border-emerald-500/20 opacity-75" : "border-slate-700/50"}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onStatusChange(item.id, nextStatus[item.status])}
          className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-all ${
            item.status === "done"
              ? "bg-emerald-500 border-emerald-500"
              : item.status === "in-progress"
              ? "border-blue-400 bg-blue-400/20"
              : "border-slate-500 hover:border-purple-400"
          }`}
        >
          {item.status === "done" && (
            <svg className="w-full h-full text-white p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${item.status === "done" ? "line-through text-slate-500" : "text-white"}`}>
            {item.title}
          </p>
          {item.description && (
            <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{item.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-2">
            <Badge color={STATUS_COLORS[item.status]} size="sm">
              {STATUS_LABELS[item.status]}
            </Badge>

            {item.assignee && (
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {item.assignee}
              </span>
            )}

            {item.dueDate && (
              <span className={`text-xs flex items-center gap-1 ${isOverdue ? "text-red-400" : "text-slate-400"}`}>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {isOverdue ? "Overdue: " : ""}{new Date(item.dueDate).toLocaleDateString()}
              </span>
            )}

            {item.source && (
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {item.sourceLink ? (
                  <a href={item.sourceLink} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors" onClick={(e) => e.stopPropagation()}>
                    {item.source}
                  </a>
                ) : (
                  item.source
                )}
              </span>
            )}
          </div>
        </div>

        <Button variant="ghost" size="sm" onClick={() => onDelete(item.id)} className="text-slate-600 hover:text-red-400 p-1 flex-shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </Button>
      </div>
    </div>
  );
}
