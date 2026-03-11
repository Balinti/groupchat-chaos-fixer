"use client";
import { TimelineEvent } from "@/lib/localStore";

interface TimelineProps {
  events: TimelineEvent[];
  filterPerson?: string;
}

const EVENT_ICONS: Record<TimelineEvent["type"], React.ReactNode> = {
  item_completed: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  decision_made: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  checkin_submitted: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  ),
  import_done: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  ),
  item_created: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  ),
  project_created: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
  ),
};

const EVENT_COLORS: Record<TimelineEvent["type"], string> = {
  item_completed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  decision_made: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  checkin_submitted: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  import_done: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
  item_created: "bg-slate-500/20 text-slate-400 border-slate-500/30",
  project_created: "bg-violet-500/20 text-violet-400 border-violet-500/30",
};

export function Timeline({ events, filterPerson }: TimelineProps) {
  const filtered = filterPerson
    ? events.filter((e) => e.person?.toLowerCase().includes(filterPerson.toLowerCase()))
    : events;

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p>No activity yet.</p>
        <p className="text-sm mt-1">Start adding items, decisions, or check-ins.</p>
      </div>
    );
  }

  return (
    <div className="relative space-y-0">
      <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-700/50" />
      {filtered.map((event, i) => (
        <div key={event.id || i} className="relative flex gap-4 pb-6">
          <div className={`relative z-10 w-10 h-10 rounded-full border flex-shrink-0 flex items-center justify-center ${EVENT_COLORS[event.type]}`}>
            {EVENT_ICONS[event.type]}
          </div>
          <div className="flex-1 pt-2 min-w-0">
            <p className="text-sm text-white">{event.description}</p>
            <div className="flex items-center gap-2 mt-1">
              {event.person && (
                <span className="text-xs text-slate-500">{event.person}</span>
              )}
              <span className="text-xs text-slate-600">
                {new Date(event.createdAt).toLocaleDateString()} at{" "}
                {new Date(event.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
