import { ArrowUpRight } from "lucide-react";
import { leadership } from "@/data/leadership";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InstagramIcon } from "@/components/ui/icons";

export function Leadership() {
  const t = leadership.tournament;
  return (
    <section id="leadership" aria-labelledby="leadership-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="leadership-title" title="Leadership and community" />

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          <div className="border border-line bg-surface/90 p-6 sm:p-8">
            <p className="text-[0.95rem] text-muted">
              {leadership.org}, {leadership.period.toLowerCase()}
            </p>
            <h3 className="mt-1 text-2xl font-semibold md:text-3xl">{leadership.role}</h3>
            <p className="mt-4 text-ink/90">{leadership.summary}</p>
          </div>

          <a
            href={t.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col border border-line bg-surface/90 p-6 transition-colors duration-200 hover:border-accent sm:p-8"
          >
            <div className="flex items-center justify-between text-[0.95rem] text-muted">
              <span>{t.when}</span>
              <InstagramIcon size={20} />
            </div>
            <h3 className="mt-1 text-2xl font-semibold md:text-3xl">{t.title}</h3>
            <p className="mt-4 text-ink/90">{t.body}</p>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.95rem] font-medium text-accent">
              View the original post on Instagram
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        </div>

        <div className="mt-12">
          <h3 className="font-display text-xl font-semibold">Skills this built</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.skills.map((s) => (
              <div key={s.title} className="border-t border-ink pt-4">
                <dt className="font-medium">{s.title}</dt>
                <dd className="mt-1.5 text-[0.98rem] text-muted">{s.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
