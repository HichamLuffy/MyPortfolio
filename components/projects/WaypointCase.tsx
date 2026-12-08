import { Info } from "lucide-react";
import { waypoint } from "@/data/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FigmaIcon, GithubIcon } from "@/components/ui/icons";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { FigmaEmbed } from "./FigmaEmbed";
import { LayoutSketch } from "./LayoutSketch";
import { findPublicFile } from "@/lib/public-files";
import { ExternalLink } from "lucide-react";

const icons = {
  live: <ExternalLink size={16} aria-hidden="true" />,
  repo: <GithubIcon size={16} />,
  figma: <FigmaIcon size={16} />,
} as const;

export function WaypointCase() {
  const cover = findPublicFile("images/projects", ["waypoint-cover.png", "waypoint-cover.jpg", "waypoint-cover.webp"]);
  const figma = waypoint.links.find((l) => l.kind === "figma")!;

  return (
    <article aria-labelledby="waypoint-title" className="border border-line bg-surface/90">
      <div className="p-6 sm:p-8 lg:p-12">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[0.95rem] text-muted">{waypoint.kicker}</p>
            <h3 id="waypoint-title" className="mt-1 text-4xl font-semibold md:text-6xl">
              {waypoint.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {waypoint.links.map((l, i) => (
              <ButtonLink key={l.href} href={l.href} variant={i === 0 ? "primary" : "secondary"} icon={icons[l.kind]}>
                {l.label}
              </ButtonLink>
            ))}
          </div>
        </header>

        <p className="mt-4 flex max-w-2xl items-start gap-2 text-sm text-muted">
          <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          {waypoint.liveNote}
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="space-y-9">
            <div>
              <h4 className="font-display text-xl font-semibold">What it does</h4>
              <p className="mt-2 text-ink/90">{waypoint.summary}</p>
            </div>
            <div>
              <h4 className="font-display text-xl font-semibold">The problem</h4>
              <p className="mt-2 text-ink/90">{waypoint.problem}</p>
            </div>
            <div>
              <h4 className="font-display text-xl font-semibold">My contribution</h4>
              <p className="mt-2 text-sm text-muted">One of five developers. The parts I owned:</p>
              <ul className="mt-3 space-y-3">
                {waypoint.contribution.map((c) => (
                  <li key={c} className="relative pl-5 text-ink/90 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-accent">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <ArchitectureDiagram />
            <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
              {waypoint.stack.map((s) => (
                <li key={s} className="border border-line bg-surface px-2.5 py-1 font-mono text-[0.75rem] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <h4 className="font-display text-2xl font-semibold">Technical decisions</h4>
          <dl className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {waypoint.decisions.map((d) => (
              <div key={d.title} className="border-l-2 border-accent pl-5">
                <dt className="font-medium text-ink">{d.title}</dt>
                <dd className="mt-1.5 text-[0.98rem] text-muted">{d.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-3xl text-ink/90">
            <span className="font-medium">What makes it interesting. </span>
            {waypoint.interesting}
          </p>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <h4 className="font-display text-2xl font-semibold">Explore the design</h4>
          <p className="mb-5 mt-2 max-w-2xl text-muted">
            The full Waypoint file, embedded from Figma. It loads only when you ask for it.
          </p>
          <FigmaEmbed
            title="Waypoint"
            figmaUrl={figma.href}
            loadLabel="Load Figma Prototype"
            preview={<LayoutSketch image={cover} alt="Preview of the Waypoint design" />}
          />
        </div>
      </div>
    </article>
  );
}
