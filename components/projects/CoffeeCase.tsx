import { ExternalLink } from "lucide-react";
import { coffee } from "@/data/projects";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FigmaIcon } from "@/components/ui/icons";
import { FigmaEmbed } from "./FigmaEmbed";
import { LayoutSketch } from "./LayoutSketch";
import { findPublicFile } from "@/lib/public-files";

export function CoffeeCase() {
  const cover = findPublicFile("images/projects", ["coffee-cover.png", "coffee-cover.jpg", "coffee-cover.webp"]);
  const link = coffee.links[0];

  return (
    <article aria-labelledby="coffee-title" className="border border-line bg-surface/90">
      <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:p-12">
        <div>
          <p className="text-[0.95rem] text-muted">{coffee.kicker}</p>
          <h3 id="coffee-title" className="mt-1 text-3xl font-semibold md:text-5xl">
            {coffee.title}
          </h3>
          <p className="mt-5 text-ink/90">{coffee.summary}</p>
          <p className="mt-4 text-ink/90">{coffee.problem}</p>

          <ul aria-label="Skills used" className="mt-6 flex flex-wrap gap-2">
            {coffee.stack.map((s) => (
              <li key={s} className="border border-line bg-surface px-2.5 py-1 font-mono text-[0.75rem]">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <ButtonLink href={link.href} icon={<FigmaIcon size={16} />}>
              {link.label}
            </ButtonLink>
          </div>
          <p className="mt-3 flex items-start gap-2 text-sm text-muted">
            <ExternalLink size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
            Design only. There is no live website for this project.
          </p>
        </div>

        <div>
          <FigmaEmbed
            title="Coffee Shop Landing Page"
            figmaUrl={link.href}
            loadLabel="Load Design"
            heightClass="h-[26rem] sm:h-[30rem] lg:h-[34rem]"
            preview={<LayoutSketch image={cover} alt="Preview of the coffee shop landing page design" />}
          />
        </div>
      </div>

      <div className="border-t border-line p-6 sm:p-8 lg:p-12">
        <h4 className="font-display text-2xl font-semibold">What the design focuses on</h4>
        <dl className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {coffee.focus.map((f) => (
            <div key={f.title} className="border-l-2 border-accent pl-5">
              <dt className="font-medium">{f.title}</dt>
              <dd className="mt-1.5 text-[0.98rem] text-muted">{f.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
