import getReadingTime from "reading-time";
import { toString } from "mdast-util-to-string";

/** Exposes `minutesRead` to post frontmatter, available after `render()`. */
export function remarkReadingTime() {
  return function (tree, { data }) {
    const { minutes } = getReadingTime(toString(tree));
    data.astro.frontmatter.minutesRead = Math.max(1, Math.ceil(minutes));
  };
}
