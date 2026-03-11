"use client";
import { useState } from "react";
import { Button } from "./ui/Button";
import { Textarea, Input } from "./ui/Input";
import { Badge } from "./ui/Badge";
import { ExtractedItem } from "@/lib/extractItems";

interface CommentInboxProps {
  onImport: (items: ExtractedItem[], source: string, sourceLink: string) => void;
}

export function CommentInbox({ onImport }: CommentInboxProps) {
  const [text, setText] = useState("");
  const [source, setSource] = useState("");
  const [sourceLink, setSourceLink] = useState("");
  const [extracted, setExtracted] = useState<ExtractedItem[]>([]);
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"input" | "review">("input");

  const handleExtract = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/extract", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      setExtracted(data.items || []);
      setSelected(new Set(data.items?.map((_: ExtractedItem, i: number) => i) || []));
      setStep("review");
    } catch {
      // Fall back to local
      const { extractItems } = await import("@/lib/extractItems");
      const items = extractItems(text);
      setExtracted(items);
      setSelected(new Set(items.map((_, i) => i)));
      setStep("review");
    } finally {
      setLoading(false);
    }
  };

  const handleImport = () => {
    const selectedItems = extracted.filter((_, i) => selected.has(i));
    onImport(selectedItems, source || "Pasted text", sourceLink);
    setText("");
    setSource("");
    setSourceLink("");
    setExtracted([]);
    setSelected(new Set());
    setStep("input");
  };

  const toggleSelect = (i: number) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const TYPE_COLORS: Record<string, "orange" | "purple" | "red"> = {
    action: "orange",
    decision: "purple",
    requirement: "red",
  };

  const CONFIDENCE_COLORS: Record<string, "emerald" | "yellow" | "slate"> = {
    high: "emerald",
    medium: "yellow",
    low: "slate",
  };

  if (step === "review") {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">
              {extracted.length} items extracted
            </h3>
            <p className="text-sm text-slate-400">
              {selected.size} selected — deselect any you don&apos;t want to import
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={() => setStep("input")}>
              Back
            </Button>
            <Button variant="primary" size="sm" onClick={handleImport} disabled={selected.size === 0}>
              Import {selected.size} items
            </Button>
          </div>
        </div>

        {extracted.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            <p>No items could be extracted from the text.</p>
            <p className="text-sm mt-1">Try adding more explicit action items (TODO, ACTION:, etc.)</p>
          </div>
        )}

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {extracted.map((item, i) => (
            <div
              key={i}
              className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                selected.has(i)
                  ? "bg-purple-500/10 border-purple-500/30"
                  : "bg-slate-800/30 border-slate-700/30 opacity-50"
              }`}
              onClick={() => toggleSelect(i)}
            >
              <div className={`w-4 h-4 rounded flex-shrink-0 mt-0.5 border-2 flex items-center justify-center ${
                selected.has(i) ? "bg-purple-600 border-purple-600" : "border-slate-600"
              }`}>
                {selected.has(i) && (
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white">{item.text}</p>
                <div className="flex gap-2 mt-1">
                  <Badge color={TYPE_COLORS[item.type]} size="sm">{item.type}</Badge>
                  <Badge color={CONFIDENCE_COLORS[item.confidence]} size="sm">{item.confidence}</Badge>
                  {item.assignee && <Badge color="cyan" size="sm">@{item.assignee}</Badge>}
                  {item.dueDate && <Badge color="yellow" size="sm">{item.dueDate}</Badge>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <Textarea
          label="Paste comment thread or doc notes"
          placeholder="Paste text from Google Docs, Slack, email threads, meeting notes...&#10;&#10;e.g.&#10;TODO: @Sarah review the proposal by Friday&#10;DECISION: We'll use React for the frontend&#10;ACTION: John to set up CI/CD pipeline&#10;Must have user authentication"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input
          label="Source name (optional)"
          placeholder="e.g. Project kickoff notes"
          value={source}
          onChange={(e) => setSource(e.target.value)}
        />
        <Input
          label="Source link (optional)"
          placeholder="https://docs.google.com/..."
          value={sourceLink}
          onChange={(e) => setSourceLink(e.target.value)}
        />
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          We&apos;ll detect TODOs, actions, decisions, @mentions and more
        </p>
        <Button
          variant="primary"
          onClick={handleExtract}
          disabled={!text.trim()}
          loading={loading}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          Extract Items
        </Button>
      </div>
    </div>
  );
}
