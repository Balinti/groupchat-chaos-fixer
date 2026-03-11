"use client";
import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { trackLogin } from "@/lib/firebase/client";
import { Suspense } from "react";

function SetSessionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState("Signing you in...");

  useEffect(() => {
    const firebase_token = searchParams.get("firebase_token");
    const uid = searchParams.get("uid");

    if (!firebase_token || !uid) {
      router.push("/app");
      return;
    }

    const processSession = async () => {
      try {
        // Decode JWT payload
        const parts = firebase_token.split(".");
        if (parts.length !== 3) throw new Error("Invalid token");
        const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));

        const userInfo = {
          uid: uid || payload.sub || payload.uid,
          displayName: payload.name || payload.displayName || "User",
          email: payload.email || "",
          photoURL: payload.picture || payload.photoURL || "",
        };

        // Store in localStorage
        localStorage.setItem("user_info", JSON.stringify(userInfo));
        setStatus("Syncing your data...");

        // Track login in Firebase
        await trackLogin(userInfo.uid, userInfo.displayName, userInfo.email);

        // Migrate local data to Firestore
        setStatus("Migrating local data...");
        await migrateLocalData(userInfo.uid);

        setStatus("Done! Redirecting...");
        router.push("/app");
      } catch (err) {
        console.error("Session error:", err);
        router.push("/app");
      }
    };

    processSession();
  }, [searchParams, router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 border-2 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-300 font-medium">{status}</p>
      </div>
    </div>
  );
}

async function migrateLocalData(uid: string) {
  try {
    const raw = localStorage.getItem("gcf_workspace");
    if (!raw) return;
    const ws = JSON.parse(raw);
    if (!ws.projects?.length && !ws.actionItems?.length) return;

    const { db, APP_SLUG } = await import("@/lib/firebase/client");
    const { doc, setDoc, serverTimestamp } = await import("firebase/firestore");

    // Migrate projects
    for (const project of ws.projects || []) {
      const ref = doc(db, `apps/${APP_SLUG}/projects`, project.id);
      await setDoc(ref, { ...project, migratedAt: serverTimestamp(), uid }, { merge: true });
    }

    // Migrate action items
    for (const item of ws.actionItems || []) {
      if (!item.projectId) continue;
      const ref = doc(db, `apps/${APP_SLUG}/projects/${item.projectId}/items`, item.id);
      await setDoc(ref, { ...item, migratedAt: serverTimestamp(), uid }, { merge: true });
    }

    // Migrate decisions
    for (const decision of ws.decisions || []) {
      if (!decision.projectId) continue;
      const ref = doc(db, `apps/${APP_SLUG}/projects/${decision.projectId}/decisions`, decision.id);
      await setDoc(ref, { ...decision, migratedAt: serverTimestamp(), uid }, { merge: true });
    }
  } catch (err) {
    console.error("Migration error:", err);
  }
}

export default function SetSessionPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <SetSessionContent />
    </Suspense>
  );
}
