// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';

// Course markdown has no top-level heading: each file opens with "## Module N: …".
// Promote that first h2 to the page's h1 so every page has exactly one.
function promoteFirstH2() {
  /** @param {any} tree */
  return (tree) => {
    let hasH1 = false;
    /** @type {any} */
    let first = null;
    (function walk(/** @type {any} */ node) {
      if (node.type === 'element') {
        if (node.tagName === 'h1') hasH1 = true;
        else if (node.tagName === 'h2' && !first) first = node;
      }
      node.children?.forEach(walk);
    })(tree);
    if (!hasH1 && first) {
      first.tagName = 'h1';
      // Styled as the h2 it was authored as, so promotion changes semantics only.
      first.properties = { ...first.properties, className: ['page-title'] };
    }
  };
}

// Serve images un-optimized in dev so replaced figures show immediately
// (Astro's image optimizer caches aggressively and made updated renders/
// diagrams appear stale). Production builds still optimize.
const dev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
  site: 'https://redstone.university',
  integrations: [
    sitemap({
      // Legacy URLs (…/draft/, underscores, double hyphens) are redirect stubs.
      filter: (page) => !/(\/draft\/|_|--)/.test(new URL(page).pathname),
    }),
  ],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  ...(dev ? { image: { service: passthroughImageService() } } : {}),
  // dev only: tell the browser never to cache responses, so replaced figures
  // always refetch (the optimized image URL is unchanged when dimensions match,
  // which otherwise serves a stale cached copy).
  ...(dev ? { vite: { server: { headers: { 'Cache-Control': 'no-store' } } } } : {}),
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, promoteFirstH2],
    // Light Shiki theme: the default (github-dark) writes per-token inline colors
    // tuned for a dark background, which are near-invisible on our light code bg.
    shikiConfig: { theme: 'github-light' },
  },
});
