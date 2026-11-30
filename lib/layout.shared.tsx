import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';

// Carried over from Mintlify docs.json → navbar
const DASHBOARD_URL = 'https://dashboard.reown.com/?utm_source=navbar&utm_medium=docs&utm_campaign=backlinks';
const DEMO_URL = 'https://demo.reown.com/?utm_source=navbar&utm_medium=docs&utm_campaign=backlinks';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // The Reown logo is the same in light and dark mode (Mintlify docs.json → logo)
      title: <Image src="/images/docs-logo.svg" alt="Reown" width={217} height={48} className="h-6 w-auto" priority />,
      url: '/',
    },
    links: [
      {
        text: 'Reown Dashboard',
        url: DASHBOARD_URL,
        external: true,
      },
      {
        // Mintlify's `navbar.primary` button. Fumadocs renders `type: 'button'` as a plain text link in
        // the navbar, so this is a custom item styled as a filled primary button
        type: 'custom',
        on: 'nav',
        children: (
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-8 items-center gap-1 rounded-xl bg-fd-primary ps-3.5 pe-2.5 font-medium text-fd-primary-foreground text-sm transition-colors hover:bg-fd-primary/90"
          >
            AppKit Demo
            <ChevronRight className="size-4" aria-hidden />
          </a>
        ),
      },
    ],
    githubUrl: 'https://github.com/reown-com/reown-docs',
  };
}
