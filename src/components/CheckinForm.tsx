"use client";
import { useState } from "react";
import { Button } from "./ui/Button";
import { Input, Textarea } from "./ui/Input";
import { useToast } from "./Toast";

interface CheckinFormProps {
  projectId: string;
  projectName: string;
  weekKey: string;
  onSubmit?: () => void;
}

export function CheckinForm({ projectId, projectName, weekKey, onSubmit }: CheckinFormProps) {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [completed, setCompleted] = useState("");
  const [blocked, setBlocked] = useState("");
  const [nextSteps, setNextSteps] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !completed.trim()) return;
    setSubmitting(true);

    try {
      await fetch("/api/checkin/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, weekKey, name, completed, blocked, nextSteps }),
      });
    } catch {}

    // Also save locally
    const { submitCheckin } = await import("@/lib/localStore");
    submitCheckin({ projectId, weekKey, name, completed, blocked, nextSteps });

    setSubmitted(true);
    showToast("Check-in submitted successfully!");
    onSubmit?.();
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="text-center py-12 space-y-4">
        <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Check-in submitted!</h3>
          <p className="text-slate-400 mt-1">Thanks {name}. Your responses have been recorded.</p>
        </div>
      </div>
    );
  }

  const weekLabel = (() => {
    const parts = weekKey.split("-W");
    if (parts.length === 2) return `Week ${parts[1]}, ${parts[0]}`;
    return weekKey;
  })();

  return (
    <div className="space-y-6">
      <div className="text-center pb-4 border-b border-slate-700/50">
        <h2 className="text-2xl font-bold text-white">{projectName}</h2>
        <p className="text-slate-400 mt-1">Weekly Check-in — {weekLabel}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Your name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <Textarea
          label="What did you complete this week? *"
          placeholder="List what you finished or made progress on..."
          value={completed}
          onChange={(e) => setCompleted(e.target.value)}
          rows={4}
          required
        />

        <Textarea
          label="What's blocking you? (optional)"
          placeholder="Any roadblocks, dependencies, or issues..."
          value={blocked}
          onChange={(e) => setBlocked(e.target.value)}
          rows={3}
        />

        <Textarea
          label="What's your plan for next week?"
          placeholder="Your priorities and planned tasks..."
          value={nextSteps}
          onChange={(e) => setNextSteps(e.target.value)}
          rows={3}
        />

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          loading={submitting}
          disabled={!name.trim() || !completed.trim()}
        >
          Submit Check-in
        </Button>
      </form>
    </div>
  );
}
