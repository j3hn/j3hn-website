# j3hn Blog — Specification

## Purpose

Personal technical blog. Static site. No auth, no CMS, no comments in v1.

## URL Structure

```
/               → home page, lists all published posts, newest-first
/blog/[slug]    → individual post page
/rss.xml        → RSS 2.0 feed
/404            → not-found page (Cloudflare Pages auto-serves 404.html)
```

## Content Schema

Files: `src/content/blog/*.md`

Required frontmatter:

| Field         | Type   | Description                              |
|---------------|--------|------------------------------------------|
| `title`       | string | Post title                               |
| `description` | string | One-line summary (used in meta and RSS)  |
| `pubDate`     | Date   | ISO 8601, e.g. `2026-04-25`              |

Optional frontmatter:

| Field         | Type     | Default | Description                        |
|---------------|----------|---------|------------------------------------|
| `updatedDate` | Date     | —       | Set if the post was revised        |
| `tags`        | string[] | `[]`    | Zero or more topic tags            |
| `draft`       | boolean  | `false` | Excluded from production builds    |

## Features (v1)

- Home page with post list (title, date, description), sorted newest-first
- Individual post pages with full Markdown rendering
- RSS feed at `/rss.xml`
- Basic SEO: `<title>`, `<meta description>`, canonical URL

## Non-Features (v1)

- Comments, search, pagination, dark mode toggle, CMS, auth

## Rendering Mode

Static (SSG). Output: `dist/`. No server-side rendering needed.

## Deployment

Cloudflare Pages (static). Build command: `npm run build`. Output directory: `dist`.
No adapter needed — Cloudflare Pages serves the static files directly. Add `@astrojs/cloudflare` only if SSR routes are introduced.
