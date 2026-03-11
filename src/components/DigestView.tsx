"use client";
import { CheckinSubmission } from "@/lib/localStore";
import { Button } from "./ui/Button";
import { useToast } from "./Toast";

interface DigestViewProps {
  submissions: CheckinSubmission[];
  projectName: string;
  weekKey: string;
}

export function DigestView({ submissions, projectName, weekKey }: DigestViewProps) {
  const { showToast } = useToast();

  const weekLabel = (() => {
    const parts = weekKey.split("-W");
    if (parts.length === 2) return `Week ${parts[1]}, ${parts[0]}`;
    return weekKey;
  })();

  const digestText = `# ${projectName} — Weekly Digest\n${weekLabel}\n\n${submissions
    .map(
      (s, i) =>
        `## ${i + 1}. ${s.name}\n\n**Completed:**\n${s.completed}\n\n${
          s.blocked ? `**Blockers:**\n${s.blocked}\n\n` : ""
        }**Next week:**\n${s.nextSteps || "N/A"}`
    )
    .join("\n\n---\n\n")}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(digestText).then(() => {
      showToast("Digest copied to clipboard!");
    });
  };

  if (submissions.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
        <p>No check-ins submitted yet for this week.</p>
        <p className="text-sm mt-1">Share the check-in link with your team.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">{projectName}</h2>
          <p className="text-slate-400">{weekLabel} — {submissions.length} response{submissions.length !== 1 ? "s" : ""}</p>
        </div>
        <Button variant="secondary" size="sm" onClick={handleCopy}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
          </svg>
          Copy Digest
        </Button>
      </div>

      {/* Blockers summary */}
      {submissions.some((s) => s.blocked?.trim()) && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-red-400 mb-3 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Active Blockers
          </h3>
          <div className="space-y-2">
            {submissions
              .filter((s) => s.blocked?.trim())
              .map((s) => (
                <div key={s.id} className="flex gap-2">
                  <span className="text-xs font-medium text-red-400 flex-shrink-0 mt-0.5">{s.name}:</span>
                  <p className="text-sm text-slate-300">{s.blocked}</p>
                </div>
              ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {submissions.map((submission, i) => (
          <div key={submission.id} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-sm font-bold text-white">
                {submission.name?.[0]?.toUpperCase() || (i + 1)}
              </div>
              <div>
                <p className="font-semibold text-white">{submission.name}</p>
                <p className="text-xs text-slate-500">
                  {new Date(submission.submittedAt).toLocaleDateString()} at{" "}
                  {new Date(submission.submittedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wide mb-1">Completed</p>
                <p className="text-sm text-slate-300 whitespace-pre-wrap">{submission.completed}</p>
              </div>
              {submission.blocked?.trim() && (
                <div>
                  <p className="text-xs font-semibold text-red-400 uppercase tracking-wide mb-1">Blocked</p>
                  <p className="text-sm text-slate-300 whitespace-pre-wrap">{submission.blocked}</p>
                </div>
              )}
              {submission.nextSteps?.trim() && (
                <div>
                  <p className="text-xs font-semibold text-blue-400 uppercase tracking-wide mb-1">Next Week</p>
                  <p className="text-sm text-slate-300 whitespace-pre-wrap">{submission.nextSteps}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
