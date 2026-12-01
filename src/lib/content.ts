import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { SHELVES, type ShelfId } from "./shelves";

/**
 * Project content layer.
 *
 * Adding a project = drop one .mdx file into content/projects/
 * (plus an optional image in public/images/projects/). The frontmatter is
 * validated at build time — bad data fails the build, not the visitor.
 */

const PROJECT_TAGS = ["ML", "Full stack", "Security", "CV"] as const;

// Strict: a misspelled frontmatter key fails the build instead of vanishing.
const projectSchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1).max(160),
  role: z.string().min(1),
  dates: z.string().min(1),
  tech: z.array(z.string().min(1)).min(1),
  tags: z.array(z.enum(PROJECT_TAGS)).min(1),
  category: z.enum(SHELVES.map((s) => s.id) as [ShelfId, ...ShelfId[]]),
  team: z.string().min(1).optional(),
  kind: z.string().min(1).optional(),
  materials: z
    .array(
      z.strictObject({
        label: z.string().min(1),
        href: z
          .string()
          .regex(
            /^(\/(?!\/)|https?:\/\/)/,
            "href must be a site path starting with a single / or a full http:// or https:// URL",
          ),
        note: z.string().min(1).optional(),
      }),
    )
    .default([]),
  links: z
    .strictObject({
      github: z.string().url().optional(),
      demo: z.string().url().optional(),
      paper: z.string().url().optional(),
    })
    .default({}),
  image: z.string().startsWith("/").optional(),
  highlights: z.array(z.string().min(1)).max(3).optional(),
  order: z.number().int().default(999),
  draft: z.boolean().default(false),
});

export type ProjectFrontmatter = z.infer<typeof projectSchema>;
export type ProjectTag = (typeof PROJECT_TAGS)[number];

export type Project = ProjectFrontmatter & {
  slug: string;
  /** Raw MDX body (rendered with next-mdx-remote/rsc). */
  body: string;
};

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

function loadProject(filename: string): Project {
  const slug = filename.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(PROJECTS_DIR, filename), "utf8");
  const { data, content } = matter(raw);
  const parsed = projectSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(
      `Invalid frontmatter in content/projects/${filename}:\n${parsed.error.message}`,
    );
  }
  return { ...parsed.data, slug, body: content };
}

const shelfIndex = (id: ShelfId) => SHELVES.findIndex((s) => s.id === id);

/** All non-draft projects: by shelf order, then `order`, then title. */
export function getAllProjects(): Project[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(loadProject)
    .filter((p) => !p.draft)
    .sort(
      (a, b) =>
        shelfIndex(a.category) - shelfIndex(b.category) ||
        a.order - b.order ||
        a.title.localeCompare(b.title),
    );
}

export function getProjectsByShelf(): Record<ShelfId, Project[]> {
  const byShelf = Object.fromEntries(
    SHELVES.map((s) => [s.id, [] as Project[]]),
  ) as Record<ShelfId, Project[]>;
  for (const p of getAllProjects()) byShelf[p.category].push(p);
  return byShelf;
}

const YEAR = /\b(19|20)\d{2}\b/g;

/** The last four-digit year in a dates string: "Jan 2024 – May 2026" → "2026". */
export function projectYear(dates: string): string {
  const years = dates.match(YEAR) ?? [];
  return years.at(-1) ?? "";
}

/** First and last four-digit years: "Jun 2021 – Apr 2022" → "2021 – 2022". */
export function yearRange(dates: string): string {
  const years = dates.match(YEAR) ?? [];
  const first = years[0] ?? "";
  const last = years.at(-1) ?? "";
  return first === last ? first : `${first} – ${last}`;
}

/** Plain English list: ["A", "B", "C"] → "A, B and C". */
export function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}
