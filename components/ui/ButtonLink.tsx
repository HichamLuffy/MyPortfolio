import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  icon?: ReactNode;
  /** Opens in a new tab with safe rel attributes. Defaults to true for absolute URLs. */
  external?: boolean;
  className?: string;
};

const base =
  "group inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[0.95rem] font-medium leading-none transition-colors duration-200 focus-visible:outline-offset-2";

const variants = {
  primary: "bg-ink text-white hover:bg-accent",
  secondary: "border border-line bg-surface text-ink hover:border-ink",
  quiet: "text-ink hover:text-accent px-0",
};

export function ButtonLink({ href, children, variant = "secondary", icon, external, className = "" }: Props) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {icon}
      <span>{children}</span>
      {isExternal && (
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="-ml-0.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
      {isExternal && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
