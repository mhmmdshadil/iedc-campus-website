import Link from "next/link";
import { Menu } from "lucide-react";
import { navLinks, siteContent } from "@/data/content";
import { Container } from "@/components/UI";

export function Navbar() {
  return (
    <header className="border-b border-border bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {siteContent.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <details className="relative md:hidden">
          <summary
            aria-label="Toggle navigation menu"
            className="flex cursor-pointer list-none items-center rounded-md border border-border p-2 text-foreground"
          >
            <Menu className="h-5 w-5" />
          </summary>
          <nav
            aria-label="Mobile"
            className="absolute right-0 mt-2 w-48 rounded-md border border-border bg-background p-2 shadow-sm"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded px-3 py-2 text-sm text-muted hover:bg-surface hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </details>
      </Container>
    </header>
  );
}
