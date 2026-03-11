"use client";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { SoftSavePrompt } from "@/components/SoftSavePrompt";
import { ActionItemCard } from "@/components/ActionItemCard";
import { DecisionCard } from "@/components/DecisionCard";
import { CommentInbox } from "@/components/CommentInbox";
import { Timeline } from "@/components/Timeline";
import { DigestView } from "@/components/DigestView";
import { CheckinForm } from "@/components/CheckinForm";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { Tabs } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/Toast";
import { useAuth } from "@/lib/authContext";
import {
  getProject,
  getActionItems,
  getDecisions,
  getEvents,
  getCheckins,
  createActionItem,
  createDecision,
  updateActionItem,
  deleteActionItem,
  deleteDecision,
  importExtractedItems,
  Project,
  ActionItem,
  Decision,
  TimelineEvent,
  CheckinSubmission,
} from "@/lib/localStore";
import { ExtractedItem } from "@/lib/extractItems";
import { SkeletonList } from "@/components/SkeletonLoader";
import { APP_URL } from "@/lib/firebase/config";

function getCurrentWeekKey() {
  const now = new Date();
  const year = now.getFullYear();
  const start = new Date(year, 0, 1);
  const week = Math.ceil(((now.getTime() - start.getTime()) / 86400000 + start.getDay() + 1) / 7);
  return `${year}-W${String(week).padStart(2, "0")}`;
}

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;
  const { user, anonId, loading } = useAuth();
  const { showToast } = useToast();

  const [project, setProject] = useState<Project | null>(null);
  const [items, setItems] = useState<ActionItem[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [checkins, setCheckins] = useState<CheckinSubmission[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState("inbox");

  // Filters
  const [statusFilter, setStatusFilter] = useState<ActionItem["status"] | "all">("all");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [personFilter, setPersonFilter] = useState("");

  // Modals
  const [showAddItem, setShowAddItem] = useState(false);
  const [showAddDecision, setShowAddDecision] = useState(false);
  const [showCheckin, setShowCheckin] = useState(false);
  const [showDigest, setShowDigest] = useState(false);

  // Form state - item
  const [itemTitle, setItemTitle] = useState("");
  const [itemAssignee, setItemAssignee] = useState("");
  const [itemDue, setItemDue] = useState("");
  const [itemSource, setItemSource] = useState("");
  const [itemSourceLink, setItemSourceLink] = useState("");
  const [itemStatus, setItemStatus] = useState<ActionItem["status"]>("open");

  // Form state - decision
  const [decTitle, setDecTitle] = useState("");
  const [decDesc, setDecDesc] = useState("");
  const [decMadeBy, setDecMadeBy] = useState("");
  const [decDate, setDecDate] = useState(new Date().toISOString().split("T")[0]);
  const [decSource, setDecSource] = useState("");
  const [decSourceLink, setDecSourceLink] = useState("");
  const [decTag, setDecTag] = useState<Decision["tag"]>("decision");

  const weekKey = getCurrentWeekKey();
  const ownerId = user?.uid || anonId;

  useEffect(() => {
    if (loading) return;
    const p = getProject(projectId);
    if (!p) {
      router.push("/app");
      return;
    }
    setProject(p);
    setItems(getActionItems(projectId));
    setDecisions(getDecisions(projectId));
    setEvents(getEvents(projectId));
    setCheckins(getCheckins(projectId, weekKey));
    setHydrated(true);
  }, [projectId, loading, router, weekKey]);

  const refresh = () => {
    setItems(getActionItems(projectId));
    setDecisions(getDecisions(projectId));
    setEvents(getEvents(projectId));
    setCheckins(getCheckins(projectId, weekKey));
  };

  const handleImport = (extractedItems: ExtractedItem[], source: string, sourceLink: string) => {
    importExtractedItems(projectId, extractedItems, source, sourceLink, ownerId);
    refresh();
    showToast(`Imported ${extractedItems.length} items from "${source}"`);
    setActiveTab("items");
  };

  const handleStatusChange = (id: string, status: ActionItem["status"]) => {
    updateActionItem(id, { status });
    refresh();
    if (status === "done") showToast("Item marked as done!", "success");
  };

  const handleDeleteItem = (id: string) => {
    deleteActionItem(id);
    refresh();
    showToast("Item deleted", "info");
  };

  const handleDeleteDecision = (id: string) => {
    deleteDecision(id);
    refresh();
    showToast("Decision deleted", "info");
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemTitle.trim()) return;
    createActionItem({
      projectId,
      title: itemTitle.trim(),
      description: "",
      status: itemStatus,
      assignee: itemAssignee.trim(),
      dueDate: itemDue,
      source: itemSource.trim(),
      sourceLink: itemSourceLink.trim(),
    });
    refresh();
    setShowAddItem(false);
    setItemTitle("");
    setItemAssignee("");
    setItemDue("");
    setItemSource("");
    setItemSourceLink("");
    setItemStatus("open");
    showToast("Action item added!");
  };

  const handleAddDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!decTitle.trim()) return;
    createDecision({
      projectId,
      title: decTitle.trim(),
      description: decDesc.trim(),
      madeBy: decMadeBy.trim(),
      date: decDate,
      source: decSource.trim(),
      sourceLink: decSourceLink.trim(),
      tag: decTag,
    });
    refresh();
    setShowAddDecision(false);
    setDecTitle("");
    setDecDesc("");
    setDecMadeBy("");
    setDecDate(new Date().toISOString().split("T")[0]);
    setDecSource("");
    setDecSourceLink("");
    setDecTag("decision");
    showToast("Decision logged!");
  };

  const filteredItems = items.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (assigneeFilter && !item.assignee.toLowerCase().includes(assigneeFilter.toLowerCase())) return false;
    return true;
  });

  const checkinLink = `${APP_URL}/checkin/${projectId}/${weekKey}`;
  const digestLink = `${APP_URL}/digest/${projectId}/${weekKey}`;

  const copyLink = (link: string, label: string) => {
    navigator.clipboard.writeText(link).then(() => showToast(`${label} copied!`));
  };

  const tabs = [
    { id: "inbox", label: "Inbox", icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg> },
    { id: "items", label: "Items", count: items.length, icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg> },
    { id: "decisions", label: "Decisions", count: decisions.length, icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { id: "checkins", label: "Check-ins", count: checkins.length, icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> },
    { id: "timeline", label: "Timeline", count: events.length, icon: <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
  ];

  if (!hydrated || !project) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-5xl mx-auto px-4 py-8">
          <SkeletonList count={4} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <SoftSavePrompt />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Project Header */}
        <div className="mb-6">
          <button
            onClick={() => router.push("/app")}
            className="flex items-center gap-1 text-slate-400 hover:text-white text-sm mb-4 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All projects
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white">{project.name}</h1>
              {project.description && (
                <p className="text-slate-400 mt-1">{project.description}</p>
              )}
            </div>

            <div className="flex gap-2 flex-wrap">
              <Button variant="secondary" size="sm" onClick={() => copyLink(checkinLink, "Check-in link")}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share Check-in
              </Button>
              <Button variant="primary" size="sm" onClick={() => setShowCheckin(true)}>
                Fill Check-in
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
        </div>

        {/* Inbox Tab */}
        {activeTab === "inbox" && (
          <Card>
            <h2 className="text-lg font-bold text-white mb-4">Extract from comments</h2>
            <CommentInbox onImport={handleImport} />
          </Card>
        )}

        {/* Items Tab */}
        {activeTab === "items" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {(["all", "open", "in-progress", "done"] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                      statusFilter === s
                        ? "bg-purple-600 text-white"
                        : "bg-slate-700/50 text-slate-400 hover:text-white"
                    }`}
                  >
                    {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
                <input
                  type="text"
                  placeholder="Filter by assignee"
                  value={assigneeFilter}
                  onChange={(e) => setAssigneeFilter(e.target.value)}
                  className="px-3 py-1 bg-slate-800/50 border border-slate-700/50 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                />
              </div>
              <Button variant="primary" size="sm" onClick={() => setShowAddItem(true)}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Item
              </Button>
            </div>

            {filteredItems.length === 0 ? (
              <Card className="text-center py-12 text-slate-500">
                <p>No items yet. Import from comments or add manually.</p>
              </Card>
            ) : (
              <div className="space-y-2">
                {filteredItems.map((item) => (
                  <ActionItemCard
                    key={item.id}
                    item={item}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDeleteItem}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Decisions Tab */}
        {activeTab === "decisions" && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setShowAddDecision(true)}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Log Decision
              </Button>
            </div>

            {decisions.length === 0 ? (
              <Card className="text-center py-12 text-slate-500">
                <p>No decisions logged yet. Import from comments or add manually.</p>
              </Card>
            ) : (
              <div className="space-y-2">
                {decisions.map((decision) => (
                  <DecisionCard
                    key={decision.id}
                    decision={decision}
                    onDelete={handleDeleteDecision}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Check-ins Tab */}
        {activeTab === "checkins" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">
                  Week: <Badge color="purple">{weekKey}</Badge>
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => copyLink(checkinLink, "Check-in link")}
                >
                  Copy Check-in Link
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => copyLink(digestLink, "Digest link")}
                >
                  Copy Digest Link
                </Button>
                <Button variant="primary" size="sm" onClick={() => setShowDigest(true)}>
                  View Digest
                </Button>
              </div>
            </div>

            {checkins.length === 0 ? (
              <Card className="text-center py-12">
                <div className="space-y-3">
                  <p className="text-slate-400">No check-ins this week yet.</p>
                  <p className="text-sm text-slate-500">
                    Share the check-in link with your team or fill one yourself.
                  </p>
                  <div className="flex gap-3 justify-center mt-4">
                    <Button variant="secondary" size="sm" onClick={() => copyLink(checkinLink, "Check-in link")}>
                      Copy Link
                    </Button>
                    <Button variant="primary" size="sm" onClick={() => setShowCheckin(true)}>
                      Fill Check-in
                    </Button>
                  </div>
                </div>
              </Card>
            ) : (
              <DigestView
                submissions={checkins}
                projectName={project.name}
                weekKey={weekKey}
              />
            )}
          </div>
        )}

        {/* Timeline Tab */}
        {activeTab === "timeline" && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input
                type="text"
                placeholder="Filter by person..."
                value={personFilter}
                onChange={(e) => setPersonFilter(e.target.value)}
                className="px-3 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
              />
            </div>
            <Timeline events={events} filterPerson={personFilter} />
          </div>
        )}
      </main>

      {/* Add Item Modal */}
      <Modal open={showAddItem} onClose={() => setShowAddItem(false)} title="Add Action Item">
        <form onSubmit={handleAddItem} className="space-y-4">
          <Input label="Title *" placeholder="e.g. Write the executive summary" value={itemTitle} onChange={(e) => setItemTitle(e.target.value)} required autoFocus />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Assignee" placeholder="e.g. Sarah" value={itemAssignee} onChange={(e) => setItemAssignee(e.target.value)} />
            <Input label="Due date" type="date" value={itemDue} onChange={(e) => setItemDue(e.target.value)} />
          </div>
          <Select
            label="Status"
            value={itemStatus}
            onChange={(e) => setItemStatus(e.target.value as ActionItem["status"])}
            options={[
              { value: "open", label: "Open" },
              { value: "in-progress", label: "In Progress" },
              { value: "done", label: "Done" },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Source doc name" placeholder="Meeting notes" value={itemSource} onChange={(e) => setItemSource(e.target.value)} />
            <Input label="Source link" placeholder="https://docs.google.com/..." value={itemSourceLink} onChange={(e) => setItemSourceLink(e.target.value)} />
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" type="button" onClick={() => setShowAddItem(false)}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={!itemTitle.trim()}>Add Item</Button>
          </div>
        </form>
      </Modal>

      {/* Add Decision Modal */}
      <Modal open={showAddDecision} onClose={() => setShowAddDecision(false)} title="Log Decision / Requirement">
        <form onSubmit={handleAddDecision} className="space-y-4">
          <Input label="Title *" placeholder="e.g. Use PostgreSQL for the database" value={decTitle} onChange={(e) => setDecTitle(e.target.value)} required autoFocus />
          <Textarea label="Description" placeholder="Additional context..." value={decDesc} onChange={(e) => setDecDesc(e.target.value)} rows={3} />
          <Select
            label="Type"
            value={decTag}
            onChange={(e) => setDecTag(e.target.value as Decision["tag"])}
            options={[
              { value: "decision", label: "Decision" },
              { value: "MUST", label: "MUST (requirement)" },
              { value: "SHOULD", label: "SHOULD (requirement)" },
              { value: "COULD", label: "COULD (optional)" },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Made by" placeholder="e.g. Team vote" value={decMadeBy} onChange={(e) => setDecMadeBy(e.target.value)} />
            <Input label="Date" type="date" value={decDate} onChange={(e) => setDecDate(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Source doc name" placeholder="Meeting notes" value={decSource} onChange={(e) => setDecSource(e.target.value)} />
            <Input label="Source link" placeholder="https://docs.google.com/..." value={decSourceLink} onChange={(e) => setDecSourceLink(e.target.value)} />
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" type="button" onClick={() => setShowAddDecision(false)}>Cancel</Button>
            <Button variant="primary" type="submit" disabled={!decTitle.trim()}>Log Decision</Button>
          </div>
        </form>
      </Modal>

      {/* Check-in Modal */}
      <Modal open={showCheckin} onClose={() => setShowCheckin(false)} maxWidth="max-w-2xl">
        <CheckinForm
          projectId={projectId}
          projectName={project.name}
          weekKey={weekKey}
          onSubmit={() => {
            setShowCheckin(false);
            refresh();
          }}
        />
      </Modal>

      {/* Digest Modal */}
      <Modal open={showDigest} onClose={() => setShowDigest(false)} maxWidth="max-w-3xl">
        <DigestView submissions={checkins} projectName={project.name} weekKey={weekKey} />
      </Modal>
    </div>
  );
}
