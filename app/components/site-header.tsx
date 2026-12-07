"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Map" },
  { href: "/missions", label: "Missions" },
  { href: "/credits", label: "Credits" },
] as const;

function isCurrent(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function HeaderChrome({ pathname }: { pathname: string | null }) {
  return (
    <header className="glass flex shrink-0 flex-col gap-2 rounded-2xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <Link
        href="/"
        className="block w-fit text-ink no-underline hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <h1 className="m-0 text-3xl font-medium tracking-tight">Celestial Archives</h1>
        <p className="m-0 mt-1 font-ui text-sm">NASA Hardware Left Behind</p>
      </Link>
      <nav aria-label="Primary" className="flex flex-wrap items-center gap-4">
        {NAV.map((item) => {
          const current = pathname !== null && isCurrent(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={current ? "nav-link nav-link-current" : "nav-link"}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

/** Active link depends on the request URL, so prerender uses the unmarked header. */
export function SiteHeaderFallback() {
  return <HeaderChrome pathname={null} />;
}

export function SiteHeader() {
  const pathname = usePathname();
  return <HeaderChrome pathname={pathname} />;
}
