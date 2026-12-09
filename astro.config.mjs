// @ts-check
import { defineConfig } from 'astro/config';

// This repo has a custom domain (see public/CNAME), so the site is served
// from the root of https://www.graphic.asia and no `base` is needed.
// If you ever remove the custom domain, change these two lines to:
//   site: 'https://ejavier2022.github.io',
//   base: '/asia-graphic',
export default defineConfig({
  site: 'https://www.graphic.asia',
  trailingSlash: 'ignore',
});
