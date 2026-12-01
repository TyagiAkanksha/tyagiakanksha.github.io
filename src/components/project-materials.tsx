import type { Project } from "@/lib/content";

/** The paper, code or documents behind a project. Renders nothing when empty. */
export function ProjectMaterials({ items }: { items: Project["materials"] }) {
  if (items.length === 0) return null;

  return (
    <section className="mt-12 border-t border-line pt-8">
      {/* Same size and weight as the MDX body's h2 (prose h2 with the .prose-v1 overrides). */}
      <h2 className="text-2xl font-medium">
        Materials
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => {
          const external = item.href.startsWith("http");
          return (
            <li
              key={`${item.href}|${item.label}`}
              className="flex flex-col gap-0.5"
            >
              <a
                href={item.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="link self-start text-[17px]"
              >
                {item.label}
              </a>
              {item.note ? (
                <span className="text-[15px] text-muted">{item.note}</span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
