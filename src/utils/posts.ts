import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export function filterPublished(posts: Post[]): Post[] {
  return posts.filter((p) => !p.data.draft);
}

export function sortByDate(posts: Post[]): Post[] {
  return posts.slice().sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );
}

export function getPublishedPosts(posts: Post[]): Post[] {
  return sortByDate(filterPublished(posts));
}
