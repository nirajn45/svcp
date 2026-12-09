"use client";

import { usePathname } from "next/navigation";

const STANDALONE_ROUTES = ["/E-Journal"];

interface SiteLayoutProps {
  header: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}

export default function SiteLayout({ header, footer, children }: SiteLayoutProps) {
  const pathname = usePathname();
  const normalizedPath = pathname?.toLowerCase() ?? "";

  const isStandaloneRoute = STANDALONE_ROUTES.some((route) => {
    const normalizedRoute = route.toLowerCase();
    return (
      normalizedPath === normalizedRoute ||
      normalizedPath.startsWith(`${normalizedRoute}/`)
    );
  });

  if (isStandaloneRoute) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      <main className="min-h-screen w-full">{children}</main>
      {footer}
    </>
  );
}
