import { getCollection, render, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * Published posts, newest first. In production, drafts and future-dated
 * (scheduled) posts are excluded; in dev they show so they can be previewed.
 * The site is static, so a scheduled post goes live on the first build after
 * its date.
 */
export async function getPublishedPosts(): Promise<Post[]> {
  const now = Date.now();
  const posts = await getCollection("blog", ({ data }) =>
    import.meta.env.PROD ? !data.draft && data.date.getTime() <= now : true
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getRelated(post: Post, posts: Post[], limit = 3): Post[] {
  const tags = new Set(post.data.tags.map(slugify));
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({
      post: p,
      score: p.data.tags.filter((t) => tags.has(slugify(t))).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.post.data.date.getTime() - a.post.data.date.getTime())
    .slice(0, limit)
    .map((x) => x.post);
}

/** Newer and older neighbours in date order. */
export function getAdjacent(post: Post, posts: Post[]) {
  const i = posts.findIndex((p) => p.id === post.id);
  return {
    newer: i > 0 ? posts[i - 1] : undefined,
    older: i >= 0 && i < posts.length - 1 ? posts[i + 1] : undefined,
  };
}

export function getSeriesPosts(post: Post, posts: Post[]): Post[] {
  if (!post.data.series) return [];
  return posts
    .filter((p) => p.data.series === post.data.series)
    .sort(
      (a, b) =>
        (a.data.seriesOrder ?? 0) - (b.data.seriesOrder ?? 0) ||
        a.data.date.getTime() - b.data.date.getTime()
    );
}

/** Map of slug -> { name, posts } for tags, categories or series. */
export function groupBy(posts: Post[], pick: (p: Post) => string[]) {
  const map = new Map<string, { name: string; posts: Post[] }>();
  for (const post of posts) {
    for (const name of pick(post)) {
      const slug = slugify(name);
      const entry = map.get(slug) ?? { name, posts: [] };
      entry.posts.push(post);
      map.set(slug, entry);
    }
  }
  return map;
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export const minutesRead = async (post: Post): Promise<number> => {
  const { remarkPluginFrontmatter } = await render(post);
  return remarkPluginFrontmatter.minutesRead ?? 1;
};
