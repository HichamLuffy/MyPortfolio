import { Database, Layout, PenTool, Server, Terminal, type LucideIcon } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<string, LucideIcon> = {
  frontend: Layout,
  backend: Server,
  data: Database,
  design: PenTool,
  systems: Terminal,
};

const span: Record<string, string> = {
  frontend: "lg:col-span-3",
  design: "lg:col-span-3",
  backend: "lg:col-span-2",
  data: "lg:col-span-2",
  systems: "lg:col-span-2",
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="skills-title" title="Skills">
          Grouped by what I use them for, each tied to something I built.
        </SectionHeading>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((g) => {
            const Icon = icons[g.id] ?? Layout;
            return (
              <div key={g.id} className={`border border-line bg-surface/90 p-6 ${span[g.id] ?? "lg:col-span-2"}`}>
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center bg-accent-soft text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold">{g.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted">{g.evidence}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li key={item} className="border border-line bg-canvas/60 px-2.5 py-1 text-[0.9rem]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
