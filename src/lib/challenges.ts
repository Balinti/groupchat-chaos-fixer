export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: "setup" | "planning" | "execution" | "review" | "team";
  xp: number;
  difficulty: "easy" | "medium" | "hard";
}

export const CHALLENGES: Challenge[] = [
  // Setup (1-10)
  {
    id: "setup-1",
    title: "Create Your First Project",
    description: "Set up your first project in the dashboard.",
    category: "setup",
    xp: 50,
    difficulty: "easy",
  },
  {
    id: "setup-2",
    title: "Write a Project Scope",
    description: "Define what is and isn't in scope for your project.",
    category: "setup",
    xp: 100,
    difficulty: "medium",
  },
  {
    id: "setup-3",
    title: "Define Success Criteria",
    description: "Document at least 3 measurable success criteria.",
    category: "setup",
    xp: 100,
    difficulty: "medium",
  },
  {
    id: "setup-4",
    title: "Identify All Stakeholders",
    description: "List everyone who has a stake in your project outcome.",
    category: "setup",
    xp: 75,
    difficulty: "easy",
  },
  {
    id: "setup-5",
    title: "Import Your First Comments",
    description: "Paste a comment thread and extract action items.",
    category: "setup",
    xp: 50,
    difficulty: "easy",
  },
  {
    id: "setup-6",
    title: "Sign In to Save Progress",
    description: "Sign in with Google to sync your data to the cloud.",
    category: "setup",
    xp: 75,
    difficulty: "easy",
  },
  {
    id: "setup-7",
    title: "Set Up Your Team",
    description: "Add at least 3 team member names to your project.",
    category: "setup",
    xp: 50,
    difficulty: "easy",
  },
  {
    id: "setup-8",
    title: "Link a Source Document",
    description: "Add a Google Docs link as a source receipt for an item.",
    category: "setup",
    xp: 75,
    difficulty: "easy",
  },
  {
    id: "setup-9",
    title: "Create Two Projects",
    description: "Set up a second project to manage multiple workstreams.",
    category: "setup",
    xp: 100,
    difficulty: "medium",
  },
  {
    id: "setup-10",
    title: "Name Your Milestones",
    description: "Define the 3 major milestones for your 8-week sprint.",
    category: "setup",
    xp: 125,
    difficulty: "medium",
  },

  // Planning (11-22)
  {
    id: "plan-1",
    title: "Log Your First Decision",
    description: "Record a project decision with source receipt.",
    category: "planning",
    xp: 75,
    difficulty: "easy",
  },
  {
    id: "plan-2",
    title: "Document 3 Risks",
    description: "Add 3 project risks as decisions or requirements.",
    category: "planning",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "plan-3",
    title: "Create 5 Action Items",
    description: "Add at least 5 action items to your project.",
    category: "planning",
    xp: 100,
    difficulty: "easy",
  },
  {
    id: "plan-4",
    title: "Set Due Dates on 5 Items",
    description: "Assign due dates to 5 action items.",
    category: "planning",
    xp: 100,
    difficulty: "easy",
  },
  {
    id: "plan-5",
    title: "Assign All Open Items",
    description: "Every open action item has an assignee.",
    category: "planning",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "plan-6",
    title: "Create a MUST Requirement",
    description: "Document at least one MUST requirement.",
    category: "planning",
    xp: 75,
    difficulty: "easy",
  },
  {
    id: "plan-7",
    title: "Create a SHOULD Requirement",
    description: "Document at least one SHOULD requirement.",
    category: "planning",
    xp: 75,
    difficulty: "easy",
  },
  {
    id: "plan-8",
    title: "Build Out Week 1",
    description: "Have at least 5 items due in week 1 of your sprint.",
    category: "planning",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "plan-9",
    title: "Extract 10 Items at Once",
    description: "Import a comment block that yields 10+ items.",
    category: "planning",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "plan-10",
    title: "Create a Decisions Log",
    description: "Have 5+ decisions documented in your log.",
    category: "planning",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "plan-11",
    title: "Map Dependencies",
    description: "Add notes about item dependencies in descriptions.",
    category: "planning",
    xp: 175,
    difficulty: "hard",
  },
  {
    id: "plan-12",
    title: "Generate Week 1 Check-in Link",
    description: "Create and share your first weekly check-in link.",
    category: "planning",
    xp: 125,
    difficulty: "medium",
  },

  // Execution (23-35)
  {
    id: "exec-1",
    title: "Mark 3 Items as Done",
    description: "Complete and mark 3 action items as done.",
    category: "execution",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "exec-2",
    title: "Complete Your First Check-in",
    description: "Submit a weekly check-in form.",
    category: "execution",
    xp: 100,
    difficulty: "easy",
  },
  {
    id: "exec-3",
    title: "Resolve a Comment Thread",
    description: "Import, process, and mark all items from one doc as done.",
    category: "execution",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "exec-4",
    title: "Tag All Open Action Items",
    description: "Ensure every action item has a status and assignee.",
    category: "execution",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "exec-5",
    title: "Run a Weekly Digest",
    description: "View and copy a compiled weekly check-in digest.",
    category: "execution",
    xp: 125,
    difficulty: "medium",
  },
  {
    id: "exec-6",
    title: "Move Item to In-Progress",
    description: "Update an action item status to in-progress.",
    category: "execution",
    xp: 50,
    difficulty: "easy",
  },
  {
    id: "exec-7",
    title: "Complete a Full Week",
    description: "Have check-ins submitted for all team members in one week.",
    category: "execution",
    xp: 250,
    difficulty: "hard",
  },
  {
    id: "exec-8",
    title: "Zero Inbox",
    description: "Process all items from an import into the project.",
    category: "execution",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "exec-9",
    title: "Keep 3 Consecutive Check-ins",
    description: "Submit check-ins for 3 consecutive weeks.",
    category: "execution",
    xp: 300,
    difficulty: "hard",
  },
  {
    id: "exec-10",
    title: "Close 10 Action Items",
    description: "Mark 10 action items as done across any project.",
    category: "execution",
    xp: 300,
    difficulty: "hard",
  },
  {
    id: "exec-11",
    title: "Import From 3 Sources",
    description: "Import items from 3 different source documents.",
    category: "execution",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "exec-12",
    title: "Update 5 Items in One Session",
    description: "Update the status of 5 items in a single work session.",
    category: "execution",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "exec-13",
    title: "Share a Digest Link",
    description: "Copy and share a weekly digest with your team.",
    category: "execution",
    xp: 100,
    difficulty: "easy",
  },

  // Review (36-46)
  {
    id: "review-1",
    title: "Review the Timeline",
    description: "Check the contribution timeline for your project.",
    category: "review",
    xp: 50,
    difficulty: "easy",
  },
  {
    id: "review-2",
    title: "Export to CSV",
    description: "Export your action items to CSV for review. (Pro)",
    category: "review",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "review-3",
    title: "Run a Sprint Retrospective",
    description: "Review what went well, what didn't in your check-in.",
    category: "review",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "review-4",
    title: "Audit Your Decisions Log",
    description: "Review all decisions made and verify their sources.",
    category: "review",
    xp: 175,
    difficulty: "medium",
  },
  {
    id: "review-5",
    title: "Filter by Person",
    description: "Use timeline filters to see one person's contributions.",
    category: "review",
    xp: 50,
    difficulty: "easy",
  },
  {
    id: "review-6",
    title: "Check Week-over-Week Progress",
    description: "Compare two consecutive weekly digests.",
    category: "review",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "review-7",
    title: "Identify Blockers",
    description: "Submit a check-in noting a blocker and then resolve it.",
    category: "review",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "review-8",
    title: "Complete Semester Sprint",
    description: "Reach week 8 with 5+ check-ins submitted.",
    category: "review",
    xp: 500,
    difficulty: "hard",
  },
  {
    id: "review-9",
    title: "Track Source Receipts",
    description: "Have source receipts on 10+ items.",
    category: "review",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "review-10",
    title: "Maintain Zero Open Blockers",
    description: "Resolve every blocker mentioned in check-ins.",
    category: "review",
    xp: 250,
    difficulty: "hard",
  },
  {
    id: "review-11",
    title: "View Semester Progress",
    description: "Check your semester progress bar.",
    category: "review",
    xp: 50,
    difficulty: "easy",
  },

  // Team (47-58)
  {
    id: "team-1",
    title: "First Team Check-in",
    description: "Have 2+ team members submit the same week's check-in.",
    category: "team",
    xp: 200,
    difficulty: "medium",
  },
  {
    id: "team-2",
    title: "Share a Check-in Link",
    description: "Copy and send a check-in link to a teammate.",
    category: "team",
    xp: 75,
    difficulty: "easy",
  },
  {
    id: "team-3",
    title: "Assign to 3 Different People",
    description: "Have action items assigned to 3 different team members.",
    category: "team",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "team-4",
    title: "Full Team Participation",
    description: "Everyone on the team submits a check-in in one week.",
    category: "team",
    xp: 300,
    difficulty: "hard",
  },
  {
    id: "team-5",
    title: "Identify a Blocker Together",
    description: "Have 2 people mention the same blocker in check-ins.",
    category: "team",
    xp: 200,
    difficulty: "hard",
  },
  {
    id: "team-6",
    title: "Balanced Workload",
    description: "Ensure no one person has more than 60% of all action items.",
    category: "team",
    xp: 250,
    difficulty: "hard",
  },
  {
    id: "team-7",
    title: "Document a Team Decision",
    description: "Record a decision that was made by the group.",
    category: "team",
    xp: 100,
    difficulty: "easy",
  },
  {
    id: "team-8",
    title: "Celebrate a Completion",
    description: "Note a team win in a check-in response.",
    category: "team",
    xp: 100,
    difficulty: "easy",
  },
  {
    id: "team-9",
    title: "3-Week Streak",
    description: "Submit check-ins for 3 consecutive weeks.",
    category: "team",
    xp: 300,
    difficulty: "hard",
  },
  {
    id: "team-10",
    title: "Share Digest With Team",
    description: "Send the compiled digest to 2+ team members.",
    category: "team",
    xp: 150,
    difficulty: "medium",
  },
  {
    id: "team-11",
    title: "Create Custom Check-in Prompts",
    description: "Customize your check-in form with a team-specific question.",
    category: "team",
    xp: 125,
    difficulty: "medium",
  },
  {
    id: "team-12",
    title: "8-Week Semester Sprint",
    description: "Complete all 8 weeks of a semester sprint together.",
    category: "team",
    xp: 1000,
    difficulty: "hard",
  },
];

export const CATEGORY_COLORS: Record<Challenge["category"], string> = {
  setup: "cyan",
  planning: "blue",
  execution: "purple",
  review: "emerald",
  team: "orange",
};

export const DIFFICULTY_XP: Record<Challenge["difficulty"], number> = {
  easy: 50,
  medium: 100,
  hard: 200,
};

export function getChallengesByCategory(category: Challenge["category"]): Challenge[] {
  return CHALLENGES.filter((c) => c.category === category);
}

export function getTotalXP(completedIds: string[]): number {
  return CHALLENGES.filter((c) => completedIds.includes(c.id)).reduce((sum, c) => sum + c.xp, 0);
}

export function getLevel(xp: number): { level: number; title: string; nextXP: number } {
  const levels = [
    { xp: 0, title: "Observer" },
    { xp: 200, title: "Contributor" },
    { xp: 500, title: "Collaborator" },
    { xp: 1000, title: "Organizer" },
    { xp: 2000, title: "Coordinator" },
    { xp: 3500, title: "Project Lead" },
    { xp: 5000, title: "Chaos Tamer" },
    { xp: 7500, title: "Accountability Hero" },
    { xp: 10000, title: "Master Fixer" },
  ];
  let level = 1;
  let nextXP = levels[1].xp;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].xp) {
      level = i + 1;
      nextXP = i + 1 < levels.length ? levels[i + 1].xp : levels[levels.length - 1].xp + 5000;
    }
  }
  const title = levels[Math.min(level - 1, levels.length - 1)].title;
  return { level, title, nextXP };
}
