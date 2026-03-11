"use client";
import { Project, ActionItem, Decision } from "@/lib/localStore";
import { Card } from "./ui/Card";
import { Badge } from "./ui/Badge";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
  items: ActionItem[];
  decisions: Decision[];
}

export function ProjectCard({ project, items, decisions }: ProjectCardProps) {
  const openItems = items.filter((i) => i.status === "open").length;
  const inProgressItems = items.filter((i) => i.status === "in-progress").length;
  const doneItems = items.filter((i) => i.status === "done").length;
  const totalItems = items.length;
  const progress = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

  return (
    <Link href={`/app/project/${project.id}`}>
      <Card hover className="h-full">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-600/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <span className="text-xs text-slate-500">
            {new Date(project.createdAt).toLocaleDateString()}
          </span>
        </div>

        <h3 className="font-bold text-white mb-1 line-clamp-1">{project.name}</h3>
        {project.description && (
          <p className="text-sm text-slate-400 line-clamp-2 mb-3">{project.description}</p>
        )}

        {totalItems > 0 && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-violet-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-3">
          {openItems > 0 && (
            <Badge color="orange">{openItems} open</Badge>
          )}
          {inProgressItems > 0 && (
            <Badge color="blue">{inProgressItems} in progress</Badge>
          )}
          {doneItems > 0 && (
            <Badge color="emerald">{doneItems} done</Badge>
          )}
          {decisions.length > 0 && (
            <Badge color="purple">{decisions.length} decisions</Badge>
          )}
          {totalItems === 0 && decisions.length === 0 && (
            <span className="text-xs text-slate-500">No items yet</span>
          )}
        </div>
      </Card>
    </Link>
  );
}
