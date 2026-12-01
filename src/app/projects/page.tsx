import type { Metadata } from "next";
import { ListHeading, ProjectList } from "@/components/project-list";
import { getProjectsByShelf } from "@/lib/content";
import { SHELVES } from "@/lib/shelves";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const byShelf = getProjectsByShelf();

  return (
    <>
      <h1 className="text-[30px] font-medium leading-tight">Projects</h1>
      <p className="mt-3 text-[19px] leading-[1.65] text-muted">
        Things I&apos;ve made, from products I run to papers I reproduced.
      </p>
      {SHELVES.map((shelf) =>
        byShelf[shelf.id].length > 0 ? (
          <section key={shelf.id} className="mt-12">
            <ListHeading>{shelf.name}</ListHeading>
            <ProjectList projects={byShelf[shelf.id]} />
          </section>
        ) : null,
      )}
    </>
  );
}
