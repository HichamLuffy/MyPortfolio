import { Download, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";
import { findPublicFile } from "@/lib/public-files";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export function Contact() {
  // Optional: drop your CV at public/cv/Hicham-Fhad-CV.pdf and a download button appears.
  const cv = findPublicFile("cv", ["Hicham-Fhad-CV.pdf"]);

  const rows = [
    { icon: <Mail size={18} aria-hidden="true" />, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: <GithubIcon size={18} />, label: "GitHub", value: site.github.replace(/^https?:\/\//, ""), href: site.github },
    { icon: <LinkedinIcon size={18} />, label: "LinkedIn", value: site.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: site.linkedin },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="border border-ink bg-ink p-8 text-white sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <h2 id="contact-title" className="text-3xl font-semibold leading-tight sm:text-5xl">
                Looking for a frontend, full-stack or UI/UX internship.
              </h2>
              <p className="mt-5 max-w-xl text-lg text-white/75">
                I'm also open to professional collaborations. Email is the fastest way to reach me.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-[0.95rem] font-medium text-ink transition-colors hover:bg-accent-soft"
                >
                  <Mail size={16} aria-hidden="true" />
                  Send an email
                </a>
                {cv && (
                  <a
                    href={cv}
                    download
                    className="inline-flex items-center gap-2 rounded-md border border-white/30 px-4 py-2.5 text-[0.95rem] font-medium text-white transition-colors hover:border-white"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download CV
                  </a>
                )}
              </div>
            </div>

            <ul className="divide-y divide-white/15 self-end border-y border-white/15">
              {rows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-4 py-4 transition-colors hover:text-accent-soft"
                  >
                    <span className="text-white/60">{r.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-sm text-white/60">{r.label}</span>
                      <span className="block truncate">{r.value}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-4 py-4">
                <span className="text-white/60">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm text-white/60">Location</span>
                  <span className="block">{site.location}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
