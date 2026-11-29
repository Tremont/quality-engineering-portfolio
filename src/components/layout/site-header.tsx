import Link from "next/link";
import { Container } from "@/components/layout/container";
import { DesktopNav, MobileNav } from "@/components/layout/nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <Container
        size="wide"
        className="relative flex h-16 items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="rounded-md text-base font-semibold tracking-tight"
        >
          Djuan Ellis
        </Link>
        <div className="flex items-center gap-3">
          <DesktopNav />
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
