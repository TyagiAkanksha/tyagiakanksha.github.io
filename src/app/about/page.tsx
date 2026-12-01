import type { Metadata } from "next";
import { ListHeading } from "@/components/project-list";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { publications, talks } from "@/data/publications";
import { projectYear, yearRange } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About · Akanksha Tyagi",
    url: "/about",
    images: ["/og.png"],
  },
};

/** One row: text on the left, years on the right. */
function Row({ left, right }: { left: React.ReactNode; right: string }) {
  return (
    <li className="flex items-baseline justify-between gap-4">
      <span className="min-w-0">{left}</span>
      <span className="shrink-0 whitespace-nowrap text-[15px] text-faint">
        {right}
      </span>
    </li>
  );
}

export default function AboutPage() {
  return (
    <>
      <h1 className="text-[30px] font-medium leading-tight">About</h1>

      <section className="mt-10">
        <ListHeading>Work</ListHeading>
        <ul className="space-y-3 text-[17px] leading-snug">
          {experience.map((job) => (
            <Row
              key={`${job.title}-${job.org}`}
              left={`${job.title}, ${job.org}`}
              right={yearRange(job.dates)}
            />
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <ListHeading>Papers and talks</ListHeading>
        <ul className="space-y-4 text-[17px] leading-snug">
          {publications.map((pub) => (
            <li key={pub.doi}>
              <a
                href={pub.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {pub.title}
              </a>
              <span className="text-muted">
                {" "}
                · {pub.venueShort}, {pub.year}
                {pub.award ? " · nominated for best student paper" : ""}
              </span>
            </li>
          ))}
          {talks.map((talk) => (
            <li key={talk.title}>
              {talk.title}
              <span className="text-muted"> · {talk.details}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <ListHeading>Education</ListHeading>
        <ul className="space-y-3 text-[17px] leading-snug">
          {education.map((edu) => (
            <Row
              key={edu.degree}
              left={`${edu.degree}, ${edu.school}`}
              right={projectYear(edu.date)}
            />
          ))}
        </ul>
      </section>
    </>
  );
}
