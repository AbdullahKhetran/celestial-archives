import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteHeader, SiteHeaderFallback } from "@/app/components/site-header";
import "@/app/styles/globals.css";

export const metadata: Metadata = {
  title: "Celestial Archives",
  description:
    "A map and timeline of NASA hardware left on the Moon and Mars. Coordinates and dates are copied from NASA sources.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="app-shell gap-3 p-3 sm:gap-4 sm:p-4">
        <Suspense fallback={<SiteHeaderFallback />}>
          <SiteHeader />
        </Suspense>
        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto">{children}</main>
        <footer className="glass shrink-0 rounded-2xl px-4 py-3 font-ui text-sm text-muted sm:px-6">
          <span>Moon and Mars. Coordinates are copied from the cited NASA pages.</span>
        </footer>
      </body>
    </html>
  );
}
