"use client";
import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { ChallengesPanel } from "@/components/ChallengesPanel";
import { SemesterProgress } from "@/components/SemesterProgress";
import { SoftSavePrompt } from "@/components/SoftSavePrompt";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/Toast";
import { useAuth } from "@/lib/authContext";
import {
  getWorkspace,
  createProject,
  completeChallenge,
  Project,
  ActionItem,
  Decision,
} from "@/lib/localStore";
import { SkeletonList } from "@/components/SkeletonLoader";

export default function AppPage() {
  const { user, anonId, loading } = useAuth();
  const { showToast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [allItems, setAllItems] = useState<ActionItem[]>([]);
  const [allDecisions, setAllDecisions] = useState<Decision[]>([]);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [showNewProject, setShowNewProject] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [creating, setCreating] = useState(false);
  const [activeTab, setActiveTab] = useState<"projects" | "challenges" | "progress">("projects");

  const ownerId = user?.uid || anonId;
  const FREE_LIMIT = 2;
  const isPro = false; // TODO: check subscription

  useEffect(() => {
    if (loading) return;
    const ws = getWorkspace();
    setProjects(ws.projects);
    setAllItems(ws.actionItems);
    setAllDecisions(ws.decisions);
    setCompletedChallenges(ws.completedChallenges);
    setHydrated(true);
  }, [loading]);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    if (!isPro && projects.length >= FREE_LIMIT) {
      showToast("Free plan allows 2 projects. Upgrade to Pro for unlimited.", "warning");
      return;
    }
    setCreating(true);
    const project = createProject(newName.trim(), newDesc.trim(), ownerId);
    setProjects((prev) => [...prev, project]);
    setNewName("");
    setNewDesc("");
    setShowNewProject(false);
    showToast(`Project "${project.name}" created!`);
    setCreating(false);
  };

  const handleCompleteChallenge = (id: string) => {
    completeChallenge(id);
    setCompletedChallenges((prev) => [...prev, id]);
    showToast("Challenge completed! XP earned.", "success");
  };

  const openItems = allItems.filter((i) => i.status === "open").length;
  const inProgressItems = allItems.filter((i) => i.status === "in-progress").length;

  return (
    <div className="min-h-screen">
      <Header />
      <SoftSavePrompt />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-white">
                {user ? `Hi, ${user.displayName?.split(" ")[0]}!` : "Your Dashboard"}
              </h1>
              <p className="text-slate-400 mt-1">
                {projects.length === 0
                  ? "Get started by creating your first project"
                  : `${projects.length} project${projects.length !== 1 ? "s" : ""} — ${openItems} open, ${inProgressItems} in progress`}
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowNewProject(true)}
              disabled={!isPro && projects.length >= FREE_LIMIT}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Project
            </Button>
          </div>
        </div>

        {/* Tab Nav */}
        <div className="flex gap-1 mb-6 bg-slate-800/30 p-1 rounded-xl w-fit">
          {(["projects", "challenges", "progress"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                activeTab === tab ? "bg-purple-600 text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects Tab */}
        {activeTab === "projects" && (
          <>
            {!hydrated ? (
              <SkeletonList count={3} />
            ) : projects.length === 0 ? (
              <Card className="text-center py-16">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Create your first project</h3>
                <p className="text-slate-400 mb-6 max-w-sm mx-auto">
                  Projects help you organize action items, decisions, and check-ins in one place.
                </p>
                <Button variant="primary" onClick={() => setShowNewProject(true)}>
                  Create Project
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    items={allItems.filter((i) => i.projectId === project.id)}
                    decisions={allDecisions.filter((d) => d.projectId === project.id)}
                  />
                ))}

                {!isPro && projects.length < FREE_LIMIT && (
                  <button
                    onClick={() => setShowNewProject(true)}
                    className="border-2 border-dashed border-slate-700/50 rounded-xl p-6 text-center hover:border-purple-500/40 hover:bg-slate-800/20 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center mx-auto mb-2 group-hover:bg-purple-500/20 transition-colors">
                      <svg className="w-5 h-5 text-slate-500 group-hover:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <p className="text-sm text-slate-500 group-hover:text-slate-300">Add project</p>
                  </button>
                )}

                {!isPro && projects.length >= FREE_LIMIT && (
                  <Card className="text-center py-8 border-dashed border-yellow-500/30">
                    <p className="text-sm text-slate-400 mb-3">Free plan: 2 projects max</p>
                    <Button variant="primary" size="sm" onClick={() => window.location.href = "/pricing"}>
                      Upgrade to Pro
                    </Button>
                  </Card>
                )}
              </div>
            )}

            {/* Quick Stats */}
            {projects.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                {[
                  { label: "Total Items", value: allItems.length, color: "text-purple-400" },
                  { label: "Open", value: openItems, color: "text-orange-400" },
                  { label: "In Progress", value: inProgressItems, color: "text-blue-400" },
                  { label: "Done", value: allItems.filter((i) => i.status === "done").length, color: "text-emerald-400" },
                ].map((stat) => (
                  <Card key={stat.label} className="text-center p-4">
                    <div className={`text-3xl font-extrabold ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}

        {/* Challenges Tab */}
        {activeTab === "challenges" && (
          <ChallengesPanel
            completedIds={completedChallenges}
            onComplete={handleCompleteChallenge}
          />
        )}

        {/* Progress Tab */}
        {activeTab === "progress" && (
          <div className="space-y-6">
            <SemesterProgress />
          </div>
        )}
      </main>

      {/* New Project Modal */}
      <Modal open={showNewProject} onClose={() => setShowNewProject(false)} title="New Project">
        <form onSubmit={handleCreateProject} className="space-y-4">
          <Input
            label="Project name *"
            placeholder="e.g. CS101 Final Project"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
            autoFocus
          />
          <Textarea
            label="Description (optional)"
            placeholder="What is this project about?"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            rows={3}
          />
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" type="button" onClick={() => setShowNewProject(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" loading={creating} disabled={!newName.trim()}>
              Create Project
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
