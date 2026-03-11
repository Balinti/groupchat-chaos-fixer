"use client";

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  ownerId: string; // uid or anonId
}

export interface ActionItem {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: "open" | "in-progress" | "done";
  assignee: string;
  dueDate: string;
  source: string; // doc name
  sourceLink: string;
  createdAt: string;
  updatedAt: string;
}

export interface Decision {
  id: string;
  projectId: string;
  title: string;
  description: string;
  madeBy: string;
  date: string;
  source: string;
  sourceLink: string;
  tag: "MUST" | "SHOULD" | "COULD" | "decision";
  createdAt: string;
}

export interface CheckinSubmission {
  id: string;
  projectId: string;
  weekKey: string;
  name: string;
  completed: string;
  blocked: string;
  nextSteps: string;
  submittedAt: string;
  uid?: string;
}

export interface TimelineEvent {
  id: string;
  projectId: string;
  type: "item_completed" | "decision_made" | "checkin_submitted" | "import_done" | "item_created" | "project_created";
  description: string;
  person: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}

export interface Workspace {
  projects: Project[];
  actionItems: ActionItem[];
  decisions: Decision[];
  checkins: Record<string, CheckinSubmission[]>;
  events: TimelineEvent[];
  completedChallenges: string[];
  engagementCount: number;
  anonId: string;
}

const STORAGE_KEY = "gcf_workspace";

function generateId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function getDefaultWorkspace(): Workspace {
  return {
    projects: [],
    actionItems: [],
    decisions: [],
    checkins: {},
    events: [],
    completedChallenges: [],
    engagementCount: 0,
    anonId: generateId(),
  };
}

export function getWorkspace(): Workspace {
  if (typeof window === "undefined") return getDefaultWorkspace();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const ws = getDefaultWorkspace();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ws));
      return ws;
    }
    return JSON.parse(raw);
  } catch {
    return getDefaultWorkspace();
  }
}

export function saveWorkspace(ws: Workspace) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ws));
}

export function incrementEngagement() {
  const ws = getWorkspace();
  ws.engagementCount = (ws.engagementCount || 0) + 1;
  saveWorkspace(ws);
  return ws.engagementCount;
}

// Projects
export function getProjects(): Project[] {
  return getWorkspace().projects;
}

export function createProject(name: string, description: string, ownerId: string): Project {
  const ws = getWorkspace();
  const project: Project = {
    id: generateId(),
    name,
    description,
    createdAt: new Date().toISOString(),
    ownerId,
  };
  ws.projects.push(project);
  addEvent(ws, {
    id: generateId(),
    projectId: project.id,
    type: "project_created",
    description: `Project "${name}" created`,
    person: ownerId,
    createdAt: new Date().toISOString(),
  });
  ws.engagementCount++;
  saveWorkspace(ws);
  return project;
}

export function getProject(id: string): Project | undefined {
  return getWorkspace().projects.find((p) => p.id === id);
}

// Action Items
export function getActionItems(projectId?: string): ActionItem[] {
  const ws = getWorkspace();
  if (projectId) return ws.actionItems.filter((i) => i.projectId === projectId);
  return ws.actionItems;
}

export function createActionItem(item: Omit<ActionItem, "id" | "createdAt" | "updatedAt">): ActionItem {
  const ws = getWorkspace();
  const newItem: ActionItem = {
    ...item,
    id: generateId(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  ws.actionItems.push(newItem);
  addEvent(ws, {
    id: generateId(),
    projectId: item.projectId,
    type: "item_created",
    description: `Action item created: "${item.title}"`,
    person: item.assignee || "Unknown",
    createdAt: new Date().toISOString(),
  });
  ws.engagementCount++;
  saveWorkspace(ws);
  return newItem;
}

export function updateActionItem(id: string, updates: Partial<ActionItem>) {
  const ws = getWorkspace();
  const idx = ws.actionItems.findIndex((i) => i.id === id);
  if (idx === -1) return;
  ws.actionItems[idx] = { ...ws.actionItems[idx], ...updates, updatedAt: new Date().toISOString() };
  if (updates.status === "done") {
    addEvent(ws, {
      id: generateId(),
      projectId: ws.actionItems[idx].projectId,
      type: "item_completed",
      description: `Action item completed: "${ws.actionItems[idx].title}"`,
      person: ws.actionItems[idx].assignee || "Unknown",
      createdAt: new Date().toISOString(),
    });
  }
  ws.engagementCount++;
  saveWorkspace(ws);
}

export function deleteActionItem(id: string) {
  const ws = getWorkspace();
  ws.actionItems = ws.actionItems.filter((i) => i.id !== id);
  saveWorkspace(ws);
}

// Decisions
export function getDecisions(projectId?: string): Decision[] {
  const ws = getWorkspace();
  if (projectId) return ws.decisions.filter((d) => d.projectId === projectId);
  return ws.decisions;
}

export function createDecision(decision: Omit<Decision, "id" | "createdAt">): Decision {
  const ws = getWorkspace();
  const newDecision: Decision = {
    ...decision,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  ws.decisions.push(newDecision);
  addEvent(ws, {
    id: generateId(),
    projectId: decision.projectId,
    type: "decision_made",
    description: `Decision logged: "${decision.title}"`,
    person: decision.madeBy || "Unknown",
    createdAt: new Date().toISOString(),
  });
  ws.engagementCount++;
  saveWorkspace(ws);
  return newDecision;
}

export function deleteDecision(id: string) {
  const ws = getWorkspace();
  ws.decisions = ws.decisions.filter((d) => d.id !== id);
  saveWorkspace(ws);
}

// Check-ins
export function getCheckins(projectId: string, weekKey: string): CheckinSubmission[] {
  const ws = getWorkspace();
  const key = `${projectId}_${weekKey}`;
  return ws.checkins[key] || [];
}

export function submitCheckin(submission: Omit<CheckinSubmission, "id" | "submittedAt">): CheckinSubmission {
  const ws = getWorkspace();
  const key = `${submission.projectId}_${submission.weekKey}`;
  if (!ws.checkins[key]) ws.checkins[key] = [];
  const newSub: CheckinSubmission = {
    ...submission,
    id: generateId(),
    submittedAt: new Date().toISOString(),
  };
  ws.checkins[key].push(newSub);
  addEvent(ws, {
    id: generateId(),
    projectId: submission.projectId,
    type: "checkin_submitted",
    description: `${submission.name} submitted check-in for week ${submission.weekKey}`,
    person: submission.name,
    createdAt: new Date().toISOString(),
  });
  ws.engagementCount++;
  saveWorkspace(ws);
  return newSub;
}

// Timeline
function addEvent(ws: Workspace, event: TimelineEvent) {
  ws.events.push(event);
}

export function getEvents(projectId?: string): TimelineEvent[] {
  const ws = getWorkspace();
  if (projectId) return ws.events.filter((e) => e.projectId === projectId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return ws.events.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

// Challenges
export function getCompletedChallenges(): string[] {
  return getWorkspace().completedChallenges;
}

export function completeChallenge(challengeId: string) {
  const ws = getWorkspace();
  if (!ws.completedChallenges.includes(challengeId)) {
    ws.completedChallenges.push(challengeId);
    ws.engagementCount++;
    saveWorkspace(ws);
  }
}

// Bulk import from extract
export function importExtractedItems(
  projectId: string,
  items: Array<{ type: "action" | "decision" | "requirement"; text: string; assignee?: string }>,
  source: string,
  sourceLink: string,
  ownerId: string
) {
  const ws = getWorkspace();
  let count = 0;
  for (const item of items) {
    if (item.type === "action") {
      const newItem: ActionItem = {
        id: generateId(),
        projectId,
        title: item.text,
        description: "",
        status: "open",
        assignee: item.assignee || "",
        dueDate: "",
        source,
        sourceLink,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      ws.actionItems.push(newItem);
    } else {
      const tag = item.type === "requirement" ? "MUST" : "decision";
      const newDecision: Decision = {
        id: generateId(),
        projectId,
        title: item.text,
        description: "",
        madeBy: item.assignee || ownerId,
        date: new Date().toISOString().split("T")[0],
        source,
        sourceLink,
        tag: tag as Decision["tag"],
        createdAt: new Date().toISOString(),
      };
      ws.decisions.push(newDecision);
    }
    count++;
  }
  addEvent(ws, {
    id: generateId(),
    projectId,
    type: "import_done",
    description: `Imported ${count} items from "${source}"`,
    person: ownerId,
    createdAt: new Date().toISOString(),
  });
  ws.engagementCount++;
  saveWorkspace(ws);
}

export function clearWorkspace() {
  if (typeof window === "undefined") return;
  const ws = getDefaultWorkspace();
  saveWorkspace(ws);
}
