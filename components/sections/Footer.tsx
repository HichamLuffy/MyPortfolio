import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <a href="#top" className="font-medium text-ink hover:text-accent">
          Back to top
        </a>
      </div>
    </footer>
  );
}
