import { ExternalLink } from "lucide-react";
import { nexus } from "@/data/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LayoutSketch } from "./LayoutSketch";
import { findPublicFile } from "@/lib/public-files";
import Image from "next/image";

export function NexusCase() {
  // Optional screenshot: public/images/projects/nexus-cover.png (.jpg / .webp also work)
  const cover = findPublicFile("images", ["nexus2r.png", "nexus2.jpg", "nexus2.webp", "nexus2.png"]);

  return (
    <article aria-labelledby="nexus-title" className="border border-line bg-surface/90">
      <div className="p-6 sm:p-8 lg:p-12">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[0.95rem] text-muted">{nexus.kicker}</p>
            <h3 id="nexus-title" className="mt-1 text-4xl font-semibold md:text-6xl">
              {nexus.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {nexus.links.map((l) => (
              <ButtonLink key={l.href} href={l.href} variant="primary" icon={<ExternalLink size={16} aria-hidden="true" />}>
                {l.label}
              </ButtonLink>
            ))}
          </div>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="space-y-9">
            <div>
              <h4 className="font-display text-xl font-semibold">What it does</h4>
              <p className="mt-2 text-ink/90">{nexus.summary}</p>
            </div>
            <div>
              <h4 className="font-display text-xl font-semibold">The problem</h4>
              <p className="mt-2 text-ink/90">{nexus.problem}</p>
            </div>
            <div>
              <h4 className="font-display text-xl font-semibold">My contribution</h4>
              <ul className="mt-3 space-y-3">
                {nexus.contribution.map((c) => (
                  <li key={c} className="relative pl-5 text-ink/90 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-3 before:bg-accent">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-line">
              <LayoutSketch image={cover} alt="Screenshot of the Nexus clubs platform" />
            </div>
            <ul aria-label="Technologies used" className="flex flex-wrap gap-2">
              {nexus.stack.map((s) => (
                <li key={s} className="border border-line bg-surface px-2.5 py-1 font-mono text-[0.75rem] text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <h4 className="font-display text-2xl font-semibold">Problems it solves</h4>
          <dl className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {nexus.problems.map((p) => (
              <div key={p.problem} className="border-l-2 border-accent pl-5">
                <dt className="font-medium text-ink">{p.problem}</dt>
                <dd className="mt-1.5 text-[0.98rem] text-muted">{p.solution}</dd>
              </div>
            ))}
          </dl>
        </div>

        {nexus.decisions.length > 0 && (
          <div className="mt-14 border-t border-line pt-10">
            <h4 className="font-display text-2xl font-semibold">Technical decisions</h4>
            <dl className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {nexus.decisions.map((d) => (
                <div key={d.title} className="border-l-2 border-accent pl-5">
                  <dt className="font-medium text-ink">{d.title}</dt>
                  <dd className="mt-1.5 text-[0.98rem] text-muted">{d.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="mt-14 border-t border-line pt-10">
          <h4 className="font-display text-2xl font-semibold">Who it's for</h4>
          <dl className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {nexus.audiences.map((a) => (
              <div key={a.title} className="border-t border-ink pt-4">
                <dt className="font-medium">{a.title}</dt>
                <dd className="mt-1.5 text-[0.98rem] text-muted">{a.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <h4 className="font-display text-2xl font-semibold">The team</h4>
          <p className="mt-2 max-w-2xl text-muted">Five WeDesign club members.</p>
          <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2">
            {nexus.team.map((m) => (
              <li key={m.name}>
                <span className="font-medium">{m.name}</span>
                <span className="block text-[0.98rem] text-muted">{m.role}</span>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-ink/90">
            <span className="font-medium">What makes it interesting. </span>
            {nexus.interesting}
          </p>
        </div>
      </div>
    </article>
  );
}