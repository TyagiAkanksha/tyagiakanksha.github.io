import type { Metadata } from "next";
import { ListHeading, ProjectList } from "@/components/project-list";
import { getProjectsByShelf } from "@/lib/content";
import { SHELVES } from "@/lib/shelves";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects · Akanksha Tyagi",
    url: "/projects",
    images: ["/og.png"],
  },
};

export default function ProjectsPage() {
  const byShelf = getProjectsByShelf();

  return (
    <>
      <h1 className="text-[30px] font-medium leading-tight">Projects</h1>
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
