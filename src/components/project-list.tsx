import Link from "next/link";
import { projectYear, type Project } from "@/lib/content";

/** Plain list of projects: title and year on one row, summary below. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="space-y-6">
      {projects.map((p) => (
        <li key={p.slug}>
          <div className="flex items-baseline justify-between gap-4">
            <Link
              href={`/projects/${p.slug}`}
              className="link min-w-0 text-[19px] leading-snug text-fg"
            >
              {p.title}
            </Link>
            <span className="shrink-0 whitespace-nowrap text-[15px] text-faint">
              {projectYear(p.dates)}
            </span>
          </div>
          <p className="mt-1 text-[16px] leading-relaxed text-muted">
            {p.summary}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** Small group heading used on Home, Projects and About. */
export function ListHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 font-mono text-[13px] font-semibold text-muted">
      {children}
    </h2>
  );
}
