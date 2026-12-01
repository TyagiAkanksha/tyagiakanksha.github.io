/**
 * The three project groups on the Projects page. Plain data only: no Node
 * imports, so client components can use it too.
 */
export const SHELVES = [
  { id: "engineering", name: "Products" },
  { id: "research", name: "Research" },
  { id: "coursework", name: "Coursework" },
] as const;

export type ShelfId = (typeof SHELVES)[number]["id"];
