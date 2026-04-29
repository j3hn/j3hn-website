import { describe, expect, it } from 'vitest';
import { postUrl, toSlug } from '../utils/slug';

describe('toSlug', () => {
  it('lowercases and replaces spaces with hyphens', () => {
    expect(toSlug('Hello World')).toBe('hello-world');
  });

  it('collapses multiple non-alphanumeric chars into one hyphen', () => {
    expect(toSlug('my--post')).toBe('my-post');
    expect(toSlug('foo  bar')).toBe('foo-bar');
  });

  it('strips leading and trailing hyphens', () => {
    expect(toSlug('  leading  ')).toBe('leading');
  });

  it('handles already-slugged strings', () => {
    expect(toSlug('hello-world')).toBe('hello-world');
  });
});

describe('postUrl', () => {
  it('returns the correct blog URL', () => {
    expect(postUrl('hello-world')).toBe('/blog/hello-world');
  });
});
