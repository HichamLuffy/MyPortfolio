import Image from "next/image";
import { ImageIcon, MapPin } from "lucide-react";
import { profileImageCandidates, site } from "@/data/site";
import { findPublicFile } from "@/lib/public-files";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

function ProfileCard() {
  const photo = findPublicFile("images", profileImageCandidates);

  return (
    <div className="rise relative mx-auto w-full max-w-[22rem] lg:max-w-none" style={{ "--d": "350ms" } as React.CSSProperties}>
      {/* The frame: a nod to selecting a frame on a design canvas. */}
      <p className="mb-2 font-mono text-xs text-accent">Profile</p>
      <div className="relative border border-accent bg-surface p-3 shadow-[0_24px_48px_-28px_rgba(26,32,48,0.35)]">
        {["-left-[5px] -top-[5px]", "-right-[5px] -top-[5px]", "-bottom-[5px] -left-[5px]", "-bottom-[5px] -right-[5px]"].map(
          (pos) => (
            <span key={pos} aria-hidden="true" className={`absolute ${pos} h-2.5 w-2.5 border border-accent bg-surface`} />
          ),
        )}

        {/* Photo area (4:5). Replace by adding public/images/profile.jpg */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#dfe4f2]">
          {photo ? (
            <Image
              src={photo}
              alt={`Portrait of ${site.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 380px, 22rem"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0">
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(120% 80% at 18% 8%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 55%), radial-gradient(90% 70% at 90% 100%, rgba(47,75,216,0.22) 0%, rgba(47,75,216,0) 60%), linear-gradient(180deg, #e6eaf6 0%, #d3daee 100%)",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[22%] text-center font-display text-[7.5rem] font-semibold leading-none tracking-tighter text-ink/10"
              >
                {site.initials}
              </span>
              <div className="absolute inset-4 flex flex-col items-center justify-end gap-1.5 border border-dashed border-accent/40 p-4 text-center">
                <ImageIcon size={18} className="text-accent" aria-hidden="true" />
                <p className="text-sm font-medium text-ink">Your photo goes here</p>
                <p className="font-mono text-[0.7rem] text-muted">public/images/profile.jpg</p>
              </div>
            </div>
          )}
        </div>

        <div className="px-1 pb-1 pt-4">
          <p className="font-display text-xl font-semibold">{site.name}</p>
          <p className="mt-0.5 text-[0.95rem] text-muted">Software engineering, {site.school.split(" (")[0]}</p>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-ink">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            {site.availability}
          </p>
        </div>

        {/* Cursor tag */}
        <div
          aria-hidden="true"
          className="absolute -bottom-6 -right-3 hidden items-start sm:flex lg:-right-6"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" className="text-accent" fill="currentColor">
            <path d="M3 2l7.5 19 2.7-8 8-2.8L3 2Z" />
          </svg>
          <span className="-ml-0.5 mt-4 rounded-sm bg-accent px-2 py-0.5 text-xs font-medium text-white">Hicham</span>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1fr_22.5rem] lg:gap-20">
        <div>
          <h1 id="hero-title">
            <span className="rise block text-lg font-medium text-muted md:text-xl" style={{ "--d": "0ms" } as React.CSSProperties}>
              {site.name}
            </span>
            <span
              className="rise mt-3 block text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[3.6rem]"
              style={{ "--d": "80ms" } as React.CSSProperties}
            >
              I build <span className="whitespace-nowrap">full-stack</span> web apps and design the interfaces they run on.
            </span>
          </h1>

          <p className="rise mt-6 max-w-xl text-lg text-ink/90 md:text-xl" style={{ "--d": "180ms" } as React.CSSProperties}>
            Software engineering student at 1337, working as a frontend developer and UI designer. My largest project is
            Waypoint, a real-time travel platform built with four teammates. I also wrote an HTTP server in C++, a
            raycasting engine in C and a multi-container Docker setup from scratch.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ "--d": "260ms" } as React.CSSProperties}>
            <ButtonLink href="#work" variant="primary">
              Explore my work
            </ButtonLink>
            <ButtonLink href="#contact">Contact me</ButtonLink>
          </div>

          <div
            className="rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[0.95rem] text-muted"
            style={{ "--d": "320ms" } as React.CSSProperties}
          >
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <GithubIcon size={18} /> GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-ink"
            >
              <LinkedinIcon size={18} /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin size={18} aria-hidden="true" /> {site.location}
            </span>
          </div>
        </div>

        <ProfileCard />
      </div>
    </section>
  );
}
