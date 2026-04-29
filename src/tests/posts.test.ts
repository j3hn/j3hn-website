import { describe, expect, it } from 'vitest';
import { filterPublished, getPublishedPosts, sortByDate } from '../utils/posts';
import type { Post } from '../utils/posts';

function makePost(id: string, pubDate: string, draft = false): Post {
  return {
    id,
    data: {
      title: id,
      description: '',
      pubDate: new Date(pubDate),
      tags: [],
      draft,
    },
  } as unknown as Post;
}

const older = makePost('older', '2026-01-01');
const newer = makePost('newer', '2026-04-25');
const draftPost = makePost('draft', '2026-03-01', true);

describe('filterPublished', () => {
  it('removes draft entries', () => {
    const result = filterPublished([older, newer, draftPost]);
    expect(result.map((p) => p.id)).not.toContain('draft');
  });

  it('keeps non-draft entries', () => {
    const result = filterPublished([older, newer, draftPost]);
    expect(result).toHaveLength(2);
  });

  it('returns empty array for empty input', () => {
    expect(filterPublished([])).toEqual([]);
  });
});

describe('sortByDate', () => {
  it('puts the most recent post first', () => {
    const result = sortByDate([older, newer]);
    expect(result[0].id).toBe('newer');
  });

  it('does not mutate the original array', () => {
    const input = [older, newer];
    sortByDate(input);
    expect(input[0].id).toBe('older');
  });

  it('returns empty array for empty input', () => {
    expect(sortByDate([])).toEqual([]);
  });
});

describe('getPublishedPosts', () => {
  it('excludes drafts and sorts newest-first', () => {
    const result = getPublishedPosts([older, draftPost, newer]);
    expect(result.map((p) => p.id)).toEqual(['newer', 'older']);
  });

  it('returns empty array for empty input', () => {
    expect(getPublishedPosts([])).toEqual([]);
  });
});
