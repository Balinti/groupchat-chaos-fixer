"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckinForm } from "@/components/CheckinForm";
import { ToastProvider } from "@/components/Toast";
import Link from "next/link";

export default function CheckinPage() {
  const params = useParams();
  const projectId = params.projectId as string;
  const weekKey = params.weekKey as string;
  const [projectName, setProjectName] = useState("Your Project");

  useEffect(() => {
    try {
      const ws = JSON.parse(localStorage.getItem("gcf_workspace") || "{}");
      const project = (ws.projects || []).find((p: { id: string; name: string }) => p.id === projectId);
      if (project) setProjectName(project.name);
    } catch {}
  }, [projectId]);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span className="text-white font-bold">GroupChat Chaos Fixer</span>
            </Link>
          </div>

          <div className="bg-slate-800/50 border border-purple-500/20 backdrop-blur-sm rounded-2xl p-8">
            <CheckinForm
              projectId={projectId}
              projectName={projectName}
              weekKey={weekKey}
            />
          </div>
        </div>
      </div>
    </ToastProvider>
  );
}
