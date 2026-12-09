# Photo Journal

A photo journal website, newest entries first, hosted on GitHub Pages at
**https://www.graphic.asia**.

- The home page shows the latest 12 entries, with **Older** and **Newer** links.
- Every month has its own page, and the **Archive** lists all months.
- Thumbnails are resized automatically, photos lower on the page load as you
  scroll, and clicking a photo opens it full size (use ← → to browse).

## Add a new journal entry

Each entry is two files in the `photos/` folder: the photo, and a small text
file with the same name ending in `.md`.

```
photos/
  2026-12-08-harbor-at-dusk.jpg
  2026-12-08-harbor-at-dusk.md
```

The `.md` file looks like this:

```markdown
---
title: Harbor at dusk
date: 2026-12-08
image: ./2026-12-08-harbor-at-dusk.jpg
---
Boats coming in as the lights switched on along the pier.
```

| Field      | Required | What it is                                         |
| ---------- | -------- | -------------------------------------------------- |
| `title`    | yes      | Short title shown under the photo                  |
| `date`     | yes      | `YYYY-MM-DD`. Entries are sorted by this date      |
| `image`    | yes      | The photo file, starting with `./`                 |
| `location` | no       | Shown next to the date, e.g. `location: Kyoto`     |
| `alt`      | no       | Text description of the photo for screen readers   |
| `draft`    | no       | `draft: true` hides the entry until you remove it  |

Everything below the second `---` is the description. Keep it to a sentence or
two; it can use Markdown such as **bold** or links.

Then commit and push to `main`. The site rebuilds and goes live in about a minute
(watch progress in the repo's **Actions** tab).

### Adding entries on github.com (no install needed)

1. Open the `photos/` folder on GitHub and choose **Add file → Upload files**.
   Upload your photo, renamed like `2026-12-08-my-title.jpg`.
2. Choose **Add file → Create new file**, name it `2026-12-08-my-title.md`,
   paste the template above, and fill it in.
3. Commit to `main`.

### Adding entries on your computer

With [Node.js](https://nodejs.org) 22 or newer installed:

```sh
npm install                                    # once
npm run new -- ~/Pictures/IMG_1234.jpg "Harbor at dusk"              # today's date
npm run new -- ~/Pictures/IMG_1234.jpg "Harbor at dusk" 2026-12-08   # a specific date
npm run dev                                    # preview at http://localhost:4321
```

`npm run new` copies the photo into `photos/` and creates the `.md` file for
you. Write the description, then commit and push.

## Tips

- Phone photos are fine as they are; the site makes small versions for the
  page. To keep the repository small, though, shrink very large photos to about
  2500 px on the long side before adding them. GitHub Pages works best when the
  repository stays under about 1 GB.
- The 14 sample entries can be deleted any time: remove their `.jpg` and `.md`
  files from `photos/`.
- Change entries per page with `PAGE_SIZE` in `src/lib/journal.ts`, and the site
  name with `SITE_TITLE` in `src/layouts/Base.astro`.

## How it works

- [Astro](https://astro.build) builds a static site from the entries in
  `photos/` (`src/content.config.ts`).
- `.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every
  push to `main`.
- `public/CNAME` keeps the custom domain `www.graphic.asia`.
