import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Reown Docs';
// Home page title and the site-wide fallback description
export const homeTitle = 'Reown Docs | AppKit, the all-in-one SDK for onchain apps';
export const appDescription =
  'Reown (formerly WalletConnect) developer documentation. Build seamless onchain apps with AppKit, an all-in-one SDK for wallet connections, transactions, email & social logins, on-ramp and swaps, and use the Reown Dashboard to configure projects, analytics and APIs.';
export const siteUrl = 'https://docs.reown.com';

// Docs are served from the site root so every URL from the Mintlify site keeps working.
export const docsRoute = '/';
export const docsImageRoute = '/og';
export const docsContentRoute = '/llms.mdx';

export const gitConfig = {
  user: 'reown-com',
  repo: 'reown-docs',
  branch: 'main',
};

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
