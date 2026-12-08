import { SectionHeading } from "@/components/ui/SectionHeading";

const education = [
  { school: "1337 School (42 Network)", detail: "Software Engineering, Common Core", years: "2024 to present" },
  { school: "ALX Software Engineering", detail: "Professional Certificate in Full Stack Development", years: "2023 to 2024" },
  { school: "Ibn Zohr University", detail: "Sciences de la Matière Physique (SMP)", years: "2022 to 2023" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading id="about-title" title="About" />
          <div className="max-w-xl space-y-5 text-lg text-ink/90">
            <p>
              I study software engineering at 1337 Khouribga, part of the 42 Network. There are no lectures: you build
              projects, then explain and defend them to other students. That is where I wrote a web server in C++, a
              raycasting engine in C, and Waypoint with four teammates.
            </p>
            <p>
              Before 1337 I completed the full-stack program at ALX, after a year of physics at Ibn Zohr University. I
              work on both halves of a product: I design screens in Figma, then build the React frontend and the API
              behind them.
            </p>
          </div>
        </div>

        <div className="lg:pt-24">
          <h3 className="font-display text-xl font-semibold">Education</h3>
          <ol className="mt-6 border-l border-line">
            {education.map((e) => (
              <li key={e.school} className="relative pb-8 pl-7 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[5px] top-2 h-2.5 w-2.5 border border-accent bg-surface" />
                <p className="font-medium">{e.school}</p>
                <p className="text-[0.98rem] text-muted">{e.detail}</p>
                <p className="mt-0.5 text-sm text-muted">{e.years}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
