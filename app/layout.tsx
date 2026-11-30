import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import './global.css';
import 'katex/dist/katex.css';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { PostHogProvider } from '@/components/posthog';
import SearchDialog from '@/components/search';
import { appDescription, appName, homeTitle, siteUrl } from '@/lib/shared';

const GTM_ID = 'GTM-56G35T8X';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: `%s | ${appName}` },
  description: appDescription,
  openGraph: { siteName: appName, type: 'website' },
  twitter: { card: 'summary_large_image' },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        {/* Google Tag Manager, as Mintlify loaded it (docs.json → integrations.gtm) */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <PostHogProvider>
          <RootProvider search={{ SearchDialog }}>{children}</RootProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
