"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/site/Logo";
import { site } from "@/lib/site";

// The logo is a link. On the home page (the hero page) it leads out to the parent site, misvor.com.
// On every other page it leads back to the home page.
export function LogoLink({ className = "" }: { className?: string }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return (
      <a href={site.mainSite} aria-label="MISVOR main site (misvor.com)" className={className}>
        <Logo />
      </a>
    );
  }
  return (
    <Link href="/" aria-label="MISVOR Tech home page" className={className}>
      <Logo />
    </Link>
  );
}
