import { joinList, type Project } from "@/lib/content";

/** Three plain lines under a project's title: facts, links, what it's built with. */
export function ProjectMeta({ project }: { project: Project }) {
  const facts = [project.role, project.dates, project.team, project.kind]
    .filter(Boolean)
    .join(" · ");
  const links = [
    project.links.github && { href: project.links.github, label: "Source" },
    project.links.paper && { href: project.links.paper, label: "Paper" },
    project.links.demo && { href: project.links.demo, label: "Live app" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <div className="space-y-1 text-[16px] leading-relaxed">
      <p className="text-muted">{facts}</p>
      {links.length > 0 ? (
        <p>
          {links.map((l, i) => (
            <span key={l.href}>
              {i > 0 ? <span className="text-faint"> · </span> : null}
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {l.label}
              </a>
            </span>
          ))}
        </p>
      ) : null}
      <p className="text-muted">{`Built with ${joinList(project.tech)}.`}</p>
    </div>
  );
}
