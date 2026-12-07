import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduCare AI",
  description:
    "Guidance on scholarships, government exams, careers and legal rights for Indian students and job seekers.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-5xl items-center justify-between p-4">
            <Link href="/" className="text-xl font-bold text-indigo-600">
              EduCare AI
            </Link>
            <Link href="/updates" className="text-sm text-slate-700 hover:text-indigo-600">
              Latest updates
            </Link>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl p-4 md:p-6">{children}</main>
        <footer className="mx-auto max-w-5xl p-4 text-xs text-slate-500">
          Information is for guidance only. Always verify with official sources before acting.
        </footer>
      </body>
    </html>
  );
}
