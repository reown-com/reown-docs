import type * as PageTree from 'fumadocs-core/page-tree';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import type { ReactNode } from 'react';
import { Icon } from '@/components/icon';
import { SidebarAnchors } from '@/components/sidebar-anchors';
import { baseOptions } from '@/lib/layout.shared';
import { getGlobalAnchors, getNavigationTabs, getNavigationTree, type NavAnchor } from '@/lib/navigation';

/** Every anchor icon, global or per tab, rendered here so SidebarAnchors (a client component) needn't import Icon. */
function renderAnchorIcons(tree: PageTree.Root): Record<string, ReactNode> {
  const names = new Set(getGlobalAnchors().map((a) => a.icon));
  const visit = (nodes: PageTree.Node[]) => {
    for (const node of nodes) {
      for (const a of (node as { anchors?: NavAnchor[] }).anchors ?? []) names.add(a.icon);
      if (node.type === 'folder') visit(node.children);
    }
  };
  visit(tree.children);
  return Object.fromEntries([...names].filter((n) => n !== undefined).map((n) => [n, <Icon key={n} icon={n} />]));
}

/**
 * The docs chrome: navbar, the dropdown switcher, and the sidebar. Also used by app/not-found.tsx,
 * where `outsideTree` is set because the URL matches no page.
 *
 * Reown's navigation has no navbar tabs, only Mintlify dropdowns (AppKit - Overview, React, Next, …),
 * so they're passed as the layout's tabs in `sidebar` mode: Fumadocs renders them as the switcher at
 * the top of the sidebar, with each dropdown's description, where Mintlify had it.
 */
export function DocsShell({ children, outsideTree = false }: { children: ReactNode; outsideTree?: boolean }) {
  const base = baseOptions();
  const tree = getNavigationTree();
  const dropdowns = getNavigationTabs(tree).filter((tab) => typeof tab.$folder?.root === 'string');
  return (
    <DocsLayout
      {...base}
      tree={tree}
      // With no page, keep the switcher as plain links (no folder), since none of them is current
      tabs={outsideTree ? dropdowns.map(({ $folder, ...tab }) => tab) : dropdowns}
      tabMode="sidebar"
      nav={{ ...base.nav, mode: 'top' }}
      // Mintlify global anchors, pinned above the sidebar tree. The banner is rendered inside an array
      // by Fumadocs' `Sidebar`, so it needs a key of its own.
      sidebar={{
        banner: <SidebarAnchors key="sidebar-anchors" anchors={getGlobalAnchors()} icons={renderAnchorIcons(tree)} />,
        // hides the sidebar collapse toggle in the navbar
        collapsible: false,
      }}
    >
      {children}
    </DocsLayout>
  );
}
