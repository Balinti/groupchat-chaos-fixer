"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/lib/authContext";
import { APP_URL } from "@/lib/firebase/config";

export function SoftSavePrompt() {
  const { user } = useAuth();
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (user || dismissed) return;
    const wasDismissed = sessionStorage.getItem("gcf_prompt_dismissed");
    if (wasDismissed) return;

    const check = () => {
      try {
        const ws = JSON.parse(localStorage.getItem("gcf_workspace") || "{}");
        if ((ws.engagementCount || 0) >= 3) {
          setShow(true);
        }
      } catch {}
    };

    check();
    const interval = setInterval(check, 3000);
    return () => clearInterval(interval);
  }, [user, dismissed]);

  const handleDismiss = () => {
    setShow(false);
    setDismissed(true);
    sessionStorage.setItem("gcf_prompt_dismissed", "1");
  };

  const handleSignIn = () => {
    const redirect = `${APP_URL}/auth/callback`;
    window.location.href = `https://therobots.io/hub/auth?app=groupchat-chaos-fixer&redirect=${encodeURIComponent(redirect)}`;
  };

  if (!show || user) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40 max-w-xs w-full bg-slate-800 border border-purple-500/40 rounded-2xl p-4 shadow-2xl shadow-purple-500/20 animate-in slide-in-from-bottom-4 duration-300">
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white mb-1">Save your progress</p>
          <p className="text-xs text-slate-400 mb-3">
            Sign in with Google to sync your projects across devices and unlock more features.
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleSignIn}
              className="flex-1 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold py-1.5 px-3 rounded-lg transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={handleDismiss}
              className="text-slate-500 hover:text-slate-300 text-xs py-1.5 px-2 rounded-lg transition-colors"
            >
              Later
            </button>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="text-slate-500 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
