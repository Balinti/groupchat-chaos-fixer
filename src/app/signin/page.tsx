"use client";
import { useEffect } from "react";
import { APP_URL } from "@/lib/firebase/config";

export default function SignInPage() {
  useEffect(() => {
    const redirect = `${APP_URL}/auth/callback`;
    const url = `https://therobots.io/hub/auth?app=groupchat-chaos-fixer&redirect=${encodeURIComponent(redirect)}`;
    window.location.href = url;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-400">Redirecting to sign in...</p>
      </div>
    </div>
  );
}
