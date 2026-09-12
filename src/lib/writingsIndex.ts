import type { PostFrontmatter } from "../types";

import { formatDate } from "./formatDate";

export interface WritingEntry {
  title: string;
  date: string;
  path: string;
  external: boolean;
}

/** Writing published elsewhere, listed alongside the local posts. */
const externalWritings: Omit<WritingEntry, "external">[] = [
  {
    title: "Same Dictionary, Different Geometry",
    date: "2026-06-10",
    path: "https://maincode.com/blog/same-dictionary-different-geometry",
  },
  {
    title: "MC-2: Australian Based Inference",
    date: "2026-05-25",
    path: "https://maincode.com/blog/mc-2-australian-based-inference",
  },
];

export async function getWritings(
  posts: { frontmatter: PostFrontmatter }[],
): Promise<WritingEntry[]> {
  const local = (
    import.meta.env.PROD
      ? posts.filter((post) => !post.frontmatter.draft)
      : posts
  ).map(({ frontmatter }) => ({
    title: frontmatter.title,
    date: frontmatter.date,
    path: frontmatter.path,
    external: false,
  }));

  return [
    ...local,
    ...externalWritings.map((w) => ({ ...w, external: true })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export { formatDate };
