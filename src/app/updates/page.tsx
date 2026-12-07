import updatesData from "@/data/updates.json";

interface Update {
  date: string;
  category: string;
  title: string;
  summary: string;
  source: string;
}

export default function UpdatesPage() {
  const updates = [...(updatesData as Update[])].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Latest updates</h1>
        <p className="text-sm text-slate-600">
          Each notice links to its official source. Check the source for the full, current details.
        </p>
      </div>
      <ul className="space-y-3">
        {updates.map((u) => (
          <li key={u.source + u.title} className="rounded-2xl border bg-white p-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
              {u.category} · {u.date}
            </p>
            <h2 className="mt-1 font-semibold">{u.title}</h2>
            <p className="mt-1 text-sm text-slate-700">{u.summary}</p>
            <a
              href={u.source}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-indigo-700 underline"
            >
              Official source
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
