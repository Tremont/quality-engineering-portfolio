import Link from "next/link";
import { Container } from "@/components/layout/container";
import { navItems } from "@/content/navigation";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <Container
        size="wide"
        className="flex flex-col gap-6 py-8 md:flex-row md:items-start md:justify-between"
      >
        <div>
          <p className="font-semibold">Djuan Ellis</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Quality Engineer | Manual and Automated Testing | AI-Assisted
            Quality Engineering
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/Tremont/quality-engineering-portfolio"
                className="rounded-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Source on GitHub
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
