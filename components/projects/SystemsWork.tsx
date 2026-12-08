import { Trophy } from "lucide-react";
import { systemsWork } from "@/data/projects";

const span = {
  wide: "lg:col-span-4",
  tall: "lg:col-span-2 lg:row-span-2",
  normal: "lg:col-span-2",
} as const;

export function SystemsWork() {
  return (
    <div>
      <h3 className="font-display text-2xl font-semibold md:text-3xl">More engineering work</h3>
      <p className="mt-2 max-w-2xl text-muted">
        Projects from the 1337 curriculum and a game jam, built mostly from first principles.
      </p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {systemsWork.map((p) => (
          <li
            key={p.title}
            className={`group flex flex-col border border-line bg-surface/90 p-6 transition-colors duration-200 hover:border-ink/40 ${span[p.size]}`}
          >
            <h4 className="font-display text-xl font-semibold">{p.title}</h4>
            <p className="mt-1 font-mono text-[0.75rem] text-muted">{p.tag}</p>
            <p className="mt-4 text-[0.98rem] text-ink/90">{p.body}</p>
            {"badge" in p && (
              <p className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-accent">
                <Trophy size={16} aria-hidden="true" />
                {p.badge}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
