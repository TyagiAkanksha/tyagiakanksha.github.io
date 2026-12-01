"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;

/** The one plain line at the top of every page: name home, three words. */
export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="mb-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line py-5">
      <Link href="/" className="text-[17px] font-medium text-fg">
        Akanksha Tyagi
      </Link>
      <nav aria-label="Main">
        <ul className="flex gap-5 text-[16px]">
          {nav.map((item) => {
            const current = isCurrent(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={
                    current
                      ? "text-fg underline decoration-fg underline-offset-[6px]"
                      : "text-muted transition-colors hover:text-fg"
                  }
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
