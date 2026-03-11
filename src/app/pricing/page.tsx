"use client";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

const FREE_FEATURES = [
  "2 projects",
  "Last 4 weeks of history",
  "Up to 20 action items per project",
  "Comment inbox (extract items)",
  "Decisions & requirements log",
  "Weekly check-in links",
  "Contribution timeline",
  "50+ challenge templates",
  "8-week semester progress",
  "Anonymous — no account needed",
];

const PRO_FEATURES = [
  "Everything in Free",
  "Unlimited projects",
  "Full history (no limit)",
  "Unlimited action items",
  "Export to CSV & JSON",
  "Advanced digest sharing",
  "Priority support",
  "Custom check-in prompts",
  "AI-enhanced extraction (OpenAI)",
  "Badge collection",
];

export default function PricingPage() {
  const handleProMonthly = async () => {
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "pro_monthly" }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch {
      alert("Checkout unavailable. Please check back soon.");
    }
  };

  const handleProSemester = async () => {
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "pro_semester" }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch {
      alert("Checkout unavailable. Please check back soon.");
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-white mb-4">Simple, honest pricing</h1>
          <p className="text-xl text-slate-400">
            Start free. Upgrade when your project grows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free */}
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Free</h2>
              <div className="flex items-end gap-1">
                <span className="text-5xl font-extrabold text-white">$0</span>
                <span className="text-slate-400 mb-2">forever</span>
              </div>
              <p className="text-slate-400 mt-2 text-sm">
                Everything you need for a small project. No account required.
              </p>
            </div>

            <Link href="/app">
              <Button variant="secondary" size="lg" className="w-full mb-8">
                Get started free
              </Button>
            </Link>

            <ul className="space-y-3">
              {FREE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-slate-300">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro */}
          <div className="bg-gradient-to-br from-purple-900/60 to-violet-900/60 border border-purple-500/40 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-4 right-4">
              <span className="bg-gradient-to-r from-purple-500 to-violet-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                MOST POPULAR
              </span>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Pro</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-extrabold text-white">$9</span>
                    <span className="text-slate-400 mb-2">/month</span>
                  </div>
                  <Button variant="primary" size="lg" className="w-full mt-3" onClick={handleProMonthly}>
                    Start Pro Monthly
                  </Button>
                </div>
                <div className="border-t border-purple-500/20 pt-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-end gap-1">
                      <span className="text-3xl font-extrabold text-white">$49</span>
                      <span className="text-slate-400 mb-1">/semester</span>
                    </div>
                    <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      Save 45%
                    </span>
                  </div>
                  <Button variant="secondary" size="md" className="w-full mt-2" onClick={handleProSemester}>
                    Start Pro Semester
                  </Button>
                </div>
              </div>
            </div>

            <ul className="space-y-3 mt-6">
              {PRO_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-slate-300">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-24 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">FAQ</h2>
          <div className="space-y-6">
            {[
              {
                q: "Do I need an account to use this?",
                a: "No! Everything works anonymously. Your data is stored in your browser. Sign in only if you want to sync across devices.",
              },
              {
                q: "What counts as a 'project'?",
                a: "Each group project, team, or workstream you're tracking is one project.",
              },
              {
                q: "Can I cancel anytime?",
                a: "Yes, cancel anytime. Your data stays accessible on the free tier.",
              },
              {
                q: "How does the extract feature work?",
                a: "We use heuristics to detect TODO items, decisions, @mentions, and requirements from your pasted text. With an OpenAI API key, the extraction is more accurate.",
              },
              {
                q: "Is my data private?",
                a: "In anonymous mode, all data stays in your browser. When you sign in, data syncs to Firestore under your account only.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="border-b border-slate-700/50 pb-6">
                <h3 className="text-base font-semibold text-white mb-2">{q}</h3>
                <p className="text-slate-400 text-sm">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
