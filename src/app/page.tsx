import Link from "next/link";
import { MODULES, MODULE_IDS } from "@/lib/modules";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">Clear guidance for your next opportunity</h1>
        <p className="text-slate-600">
          Ask in plain language about scholarships, government exams, careers and your legal rights.
          Every answer points to official sources so you can verify before you act.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {MODULE_IDS.map((id) => {
          const m = MODULES[id];
          return (
            <Link
              key={id}
              href={`/chat/${id}`}
              className="rounded-2xl border bg-white p-5 shadow-sm transition hover:border-indigo-400"
            >
              <h2 className="text-lg font-semibold">{m.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{m.description}</p>
            </Link>
          );
        })}
        <Link
          href="/updates"
          className="rounded-2xl border bg-white p-5 shadow-sm transition hover:border-indigo-400"
        >
          <h2 className="text-lg font-semibold">Latest updates</h2>
          <p className="mt-1 text-sm text-slate-600">
            Recent scholarship, exam and scheme notices with their official sources.
          </p>
        </Link>
      </section>
    </div>
  );
}
