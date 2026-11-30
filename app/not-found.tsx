import { Card, Cards } from 'fumadocs-ui/components/card';
import { DocsBody, DocsPage } from 'fumadocs-ui/layouts/notebook/page';
import { DocsShell } from '@/components/docs-layout';
import { Icon } from '@/components/icon';

// Exported as out/404.html; Cloudflare serves it for any unknown URL (wrangler.jsonc).
// Laid out like a full-width page: no sidebar, TOC or footer.
export default function NotFound() {
  return (
    <DocsShell outsideTree>
      <DocsPage
        data-home
        className="pt-0 md:pt-0 xl:pt-0"
        full
        toc={[]}
        footer={{ enabled: false }}
        tableOfContent={{ enabled: false }}
      >
        <DocsBody className="px-5">
          <div className="mx-auto max-w-3xl px-4 py-14 lg:px-10">
            <div className="not-prose mb-8 flex flex-col items-center text-center">
              <h1 className="text-2xl font-normal tracking-tight text-fd-foreground">Page not found</h1>
              <p className="mt-3 text-fd-muted-foreground">The page you're looking for doesn't exist or has moved.</p>
            </div>
            <Cards>
              <Card title="Quickstart" icon={<Icon icon="rocket" />} href="/">
                Start building with the Reown SDK.
              </Card>
              <Card title="AppKit overview" icon={<Icon icon="layer-group" />} href="/appkit/overview">
                Pick your framework and install AppKit.
              </Card>
              <Card title="Supported networks" icon={<Icon icon="network-wired" />} href="/appkit/networks/overview">
                See which chains AppKit supports.
              </Card>
              <Card title="Report an issue" icon={<Icon icon="bug" />} href="/advanced/report-an-issue">
                Tell us what went wrong.
              </Card>
            </Cards>
          </div>
        </DocsBody>
      </DocsPage>
    </DocsShell>
  );
}
