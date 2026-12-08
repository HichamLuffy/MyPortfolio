import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaypointCase } from "@/components/projects/WaypointCase";
import { CoffeeCase } from "@/components/projects/CoffeeCase";
import { SystemsWork } from "@/components/projects/SystemsWork";
import { NexusCase } from "@/components/projects/NexusCase";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading id="work-title" title="Projects">
          Two case studies, one engineering and one design, followed by the systems work underneath.
        </SectionHeading>
        <div className="space-y-8 md:space-y-10">
          <WaypointCase />
          <NexusCase />
          <CoffeeCase />
        </div>
        <div className="mt-20 md:mt-24">
          <SystemsWork />
        </div>
      </div>
    </section>
  );
}
