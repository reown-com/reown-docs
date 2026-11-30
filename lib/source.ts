import { transformerMetaHighlight } from '@shikijs/transformers';
import { rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins/rehype-code';
import { remarkMdxMermaid } from 'fumadocs-core/mdx-plugins/remark-mdx-mermaid';
import { llms, loader } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { defineDocs } from 'fumadocs-mdx/macro';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { z } from 'zod';
import { remarkUnwrapInlineJsx } from './remark-unwrap-inline-jsx';
import { docsRoute } from './shared';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // Frontmatter fields carried over from Mintlify.
    schema: pageSchema.extend({
      /** Label used in the sidebar instead of `title`. */
      sidebarTitle: z.string().optional(),
      /** `frame` renders the page without title, TOC and page chrome (landing pages). */
      mode: z.enum(['default', 'wide', 'frame', 'custom', 'center']).optional(),
      metatags: z.record(z.string(), z.string()).optional(),
      /**
       * Keeps the page out of every index: search engines (`robots: noindex`), the sitemap, the ⌘K search,
       * `llms.txt` and `llms-full.txt`. Leave it out of `navigation.json` too, so it has no sidebar entry.
       * The page still builds and is reachable by its URL (and its `.md` variant) for anyone given the link.
       */
      noindex: z.boolean().optional(),
      /** Mintlify external link page: its sidebar entry links to this URL instead of the page. */
      url: z.string().url().optional(),
    }),
    mdxOptions: applyMdxPreset({
      // ```mermaid code blocks → <Mermaid chart="..." />
      remarkPlugins: (plugins) => [remarkMath, remarkMdxMermaid, remarkUnwrapInlineJsx, ...plugins],
      // $$ LaTeX $$ blocks
      rehypePlugins: (plugins) => [rehypeKatex, ...plugins],
      // Some content still points at Mintlify's CDN; don't fail the build if one is unreachable.
      remarkImageOptions: { onError: 'ignore' },
      rehypeCodeOptions: {
        themes: { light: 'github-light', dark: 'github-dark' },
        fallbackLanguage: 'text',
        // Mintlify's ```tsx {4-13} line highlights, alongside Fumadocs' `// [!code highlight]` notation
        // `transformers` replaces Fumadocs' defaults rather than adding to them, so they're spread back in
        transformers: [...(rehypeCodeDefaultOptions.transformers ?? []), transformerMetaHighlight()],
      },
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api for more info
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
});

/** Pages that may be listed: everything but `noindex: true` pages. */
export function getIndexedPages() {
  return source.getPages().filter((page) => !page.data.noindex);
}

/** `source` without the `noindex` pages, for the search index. */
export const indexedSource: typeof source = {
  ...source,
  getPages: (lang) => source.getPages(lang).filter((page) => !page.data.noindex),
};

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
