import Link from "next/link";
import { Header } from "@/components/Header";

const FEATURES = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Smart Comment Inbox",
    description: "Paste comment threads from Google Docs, Slack, or email. We extract action items, decisions, and requirements automatically.",
    color: "from-purple-500/20 to-violet-500/20 border-purple-500/30",
    icon_color: "text-purple-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: "Action Item Tracker",
    description: "Track every to-do with assignee, due date, and source receipt. Filter by person, status, or project.",
    color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30",
    icon_color: "text-cyan-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Decisions & Requirements Log",
    description: "Never lose a decision again. Log MUST/SHOULD/COULD requirements with source receipts and who made the call.",
    color: "from-violet-500/20 to-purple-500/20 border-violet-500/30",
    icon_color: "text-violet-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "Weekly Check-ins",
    description: "Generate shareable check-in links. Compile responses into a digest you can copy straight into your group chat.",
    color: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
    icon_color: "text-emerald-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Contribution Timeline",
    description: "See who did what and when. Filter by person, type, or date range. Receipts-backed accountability.",
    color: "from-orange-500/20 to-amber-500/20 border-orange-500/30",
    icon_color: "text-orange-400",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "8-Week Semester Sprint",
    description: "Track progress across an 8-week sprint with milestones, challenges, and XP to keep the team motivated.",
    color: "from-pink-500/20 to-rose-500/20 border-pink-500/30",
    icon_color: "text-pink-400",
  },
];

const STATS = [
  { value: "50+", label: "Challenge templates" },
  { value: "8", label: "Week semester sprint" },
  { value: "0", label: "Setup required" },
  { value: "∞", label: "Chaos fixed" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero */}
      <section className="relative pt-20 pb-28 px-4 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-violet-500/8 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-cyan-500/8 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-sm text-purple-300 mb-8">
            <span className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse" />
            Anonymous-first — no account required
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Fix the chaos in your{" "}
            <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              group projects
            </span>
          </h1>

          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Turn comment threads into action items. Maintain a decisions log. Run weekly check-ins. See who actually did what — with source receipts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/app"
              className="inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/30"
            >
              Try it now — free
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-600/50 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all hover:-translate-y-0.5"
            >
              See pricing
            </Link>
          </div>

          <p className="text-sm text-slate-500 mt-4">
            No signup needed. All data in your browser until you&apos;re ready to sign in.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 border-y border-slate-700/30">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-extrabold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Everything your group project needs
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Built for students, freelancers, and anyone dealing with the chaos of group collaboration without a proper PM tool.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className={`bg-gradient-to-br ${feature.color} border rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-lg duration-200`}
              >
                <div className={`w-12 h-12 rounded-xl bg-slate-900/50 flex items-center justify-center mb-4 ${feature.icon_color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 bg-slate-800/20 border-y border-slate-700/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-white mb-4">How it works</h2>
            <p className="text-slate-400 text-xl">From chaos to clarity in minutes</p>
          </div>

          <div className="space-y-8">
            {[
              {
                step: "1",
                title: "Paste your comment thread",
                description: "Copy the messy discussion from Google Docs, Slack, or email and paste it in. Our extractor finds all the action items, decisions, and requirements automatically.",
                color: "text-purple-400 bg-purple-500/20 border-purple-500/30",
              },
              {
                step: "2",
                title: "Review and import",
                description: "Preview what was extracted, deselect anything irrelevant, then import the items into your project with one click. Each item keeps a receipt of its source.",
                color: "text-cyan-400 bg-cyan-500/20 border-cyan-500/30",
              },
              {
                step: "3",
                title: "Track and assign",
                description: "Set status, assignees, and due dates. Share weekly check-in links with your team and compile their responses into a digest.",
                color: "text-violet-400 bg-violet-500/20 border-violet-500/30",
              },
              {
                step: "4",
                title: "See the full picture",
                description: "The contribution timeline shows exactly who did what and when, with receipts. No more 'I thought you were doing that.'",
                color: "text-emerald-400 bg-emerald-500/20 border-emerald-500/30",
              },
            ].map((step) => (
              <div key={step.step} className="flex gap-6">
                <div className={`w-12 h-12 rounded-full border flex-shrink-0 flex items-center justify-center text-lg font-bold ${step.color}`}>
                  {step.step}
                </div>
                <div className="pt-2">
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-slate-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-white mb-6">
            Ready to fix the chaos?
          </h2>
          <p className="text-xl text-slate-400 mb-8">
            No account needed. Start tracking your project in under 2 minutes.
          </p>
          <Link
            href="/app"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-bold py-4 px-10 rounded-xl text-lg transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-purple-500/30"
          >
            Get started — it&apos;s free
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>

      <footer className="border-t border-slate-700/30 py-8 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <span>GroupChat Chaos Fixer — Built with Next.js & Firebase</span>
          <div className="flex gap-6">
            <Link href="/app" className="hover:text-white transition-colors">Dashboard</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="/signin" className="hover:text-white transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
