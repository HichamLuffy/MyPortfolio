/** Neutral wireframe used as the pre-click preview. Pass `image` to use a real screenshot instead. */
import Image from "next/image";

export function LayoutSketch({ image, alt }: { image?: string | null; alt: string }) {
  if (image) {
    return <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover object-top" />;
  }
  const bar = "bg-ink/10";
  return (
    <div className="absolute inset-0 bg-[#e9ecf3] p-5 sm:p-8">
      <div className="mx-auto flex h-full max-w-xl gap-4">
        <div className="flex h-full flex-1 flex-col gap-3 border border-line bg-surface p-3">
          <div className="flex items-center justify-between">
            <div className={`h-2 w-10 ${bar}`} />
            <div className="flex gap-2">
              <div className={`h-2 w-6 ${bar}`} />
              <div className={`h-2 w-6 ${bar}`} />
              <div className={`h-2 w-6 ${bar}`} />
            </div>
          </div>
          <div className="grid flex-[1.3] grid-cols-5 gap-3">
            <div className="col-span-3 flex flex-col justify-center gap-2">
              <div className="h-4 w-11/12 bg-ink/20" />
              <div className="h-4 w-8/12 bg-ink/20" />
              <div className={`mt-2 h-2 w-10/12 ${bar}`} />
              <div className="mt-2 h-6 w-20 bg-accent/70" />
            </div>
            <div className="col-span-2 bg-accent-soft" />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="flex-1 bg-accent-soft/80" />
                <div className={`h-2 w-3/4 ${bar}`} />
              </div>
            ))}
          </div>
        </div>
        <div className="hidden h-full w-24 flex-col gap-3 border border-line bg-surface p-2 sm:flex">
          <div className={`h-2 w-8 ${bar}`} />
          <div className="h-3 w-full bg-ink/20" />
          <div className="h-3 w-2/3 bg-ink/20" />
          <div className="h-16 bg-accent-soft" />
          <div className="h-5 w-12 bg-accent/70" />
          <div className="mt-auto h-12 bg-accent-soft/80" />
        </div>
      </div>
    </div>
  );
}
