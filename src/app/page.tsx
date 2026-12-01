import Image from "next/image";
import Link from "next/link";
import { ListHeading, ProjectList } from "@/components/project-list";
import { featuredSlugs, story } from "@/data/home";
import { site } from "@/data/site";
import { getProjectBySlug, type Project } from "@/lib/content";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  email: `mailto:${site.email}`,
  url: site.url,
  image: `${site.url}/images/dp.jpeg`,
  jobTitle: "Full Stack AI Engineer",
  alumniOf: "University of Arkansas",
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  const featured = featuredSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is Project => Boolean(p));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <div className="mb-8 flex items-center gap-4">
        <Image
          src="/images/dp.jpeg"
          alt="Portrait of Akanksha Tyagi"
          width={112}
          height={112}
          priority
          className="size-14 shrink-0 rounded-full object-cover"
        />
        <h1 className="text-[30px] font-medium leading-tight">{site.name}</h1>
      </div>

      <div className="space-y-5 text-[19px] leading-[1.65]">
        {story.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <hr className="my-12 border-line" />

      <ListHeading>Selected projects</ListHeading>
      <ProjectList projects={featured} />
      <p className="mt-8 text-[17px]">
        <Link href="/projects" className="link">
          See all projects →
        </Link>
      </p>
    </>
  );
}
