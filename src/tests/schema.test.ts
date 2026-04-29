import { describe, expect, it } from 'vitest';
import { blogPostSchema } from '../content/blogSchema';

describe('blogPostSchema', () => {
  const validPost = {
    title: 'Hello World',
    description: 'A test post.',
    pubDate: '2026-04-25',
  };

  it('parses a valid post', () => {
    const result = blogPostSchema.parse(validPost);
    expect(result.title).toBe('Hello World');
    expect(result.description).toBe('A test post.');
  });

  it('coerces pubDate string to a Date object', () => {
    const result = blogPostSchema.parse(validPost);
    expect(result.pubDate).toBeInstanceOf(Date);
  });

  it('coerces updatedDate string to a Date object', () => {
    const result = blogPostSchema.parse({ ...validPost, updatedDate: '2026-05-01' });
    expect(result.updatedDate).toBeInstanceOf(Date);
  });

  it('defaults draft to false when absent', () => {
    const result = blogPostSchema.parse(validPost);
    expect(result.draft).toBe(false);
  });

  it('defaults tags to [] when absent', () => {
    const result = blogPostSchema.parse(validPost);
    expect(result.tags).toEqual([]);
  });

  it('updatedDate is optional — absent does not throw', () => {
    expect(() => blogPostSchema.parse(validPost)).not.toThrow();
  });

  it('throws when title is missing', () => {
    const { title: _t, ...noTitle } = validPost;
    expect(() => blogPostSchema.parse(noTitle)).toThrow();
  });

  it('throws when description is missing', () => {
    const { description: _d, ...noDesc } = validPost;
    expect(() => blogPostSchema.parse(noDesc)).toThrow();
  });

  it('throws when pubDate is missing', () => {
    const { pubDate: _p, ...noPubDate } = validPost;
    expect(() => blogPostSchema.parse(noPubDate)).toThrow();
  });
});
