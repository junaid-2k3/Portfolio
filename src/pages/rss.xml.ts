import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import MarkdownIt from "markdown-it";
import sanitizeHtml from "sanitize-html";
import { getPublishedPosts } from "../lib/posts";
import { siteConfig } from "../config";

const parser = new MarkdownIt();

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${siteConfig.name} - Blog`,
    description: siteConfig.description,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
      categories: [...post.data.tags, ...post.data.categories],
      // Raw markdown rendered for feed readers; MDX bodies are left to the description.
      content: post.body && post.filePath?.endsWith(".md")
        ? sanitizeHtml(parser.render(post.body), {
            allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]),
          })
        : undefined,
    })),
  });
}
