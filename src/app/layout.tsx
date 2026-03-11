import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/authContext";
import { ToastProvider } from "@/components/Toast";

export const metadata: Metadata = {
  title: "GroupChat Chaos Fixer — Project Accountability Layer",
  description:
    "Turn comment threads into action items, maintain a decisions log, run weekly check-ins, and see a receipts-backed contribution timeline.",
  openGraph: {
    title: "GroupChat Chaos Fixer",
    description: "Project accountability for messy group chats and docs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900">
        <AuthProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
