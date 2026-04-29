import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { blogPostSchema } from './content/blogSchema';

const blog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/blog',
    generateId: ({ entry }: { entry: string }) => entry.replace(/\.md$/, ''),
  }),
  schema: blogPostSchema,
});

export const collections = { blog };
