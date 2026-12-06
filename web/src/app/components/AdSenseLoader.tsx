'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';

const EDITORIAL_AD_PATHS = new Set([
  '/',
  '/guides',
  '/salary-guide',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
]);

export function isEditorialAdRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  if (EDITORIAL_AD_PATHS.has(pathname)) return true;
  if (pathname.startsWith('/guides/')) return true;
  return false;
}

export default function AdSenseLoader() {
  const pathname = usePathname();

  if (!isEditorialAdRoute(pathname)) {
    return null;
  }

  return (
    <Script
      id="adsense-editorial-loader"
      async
      strategy="afterInteractive"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3004467059794580"
      crossOrigin="anonymous"
    />
  );
}
