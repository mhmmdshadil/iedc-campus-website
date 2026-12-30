"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, siteContent } from "@/data/content";
import { ButtonLink, Container } from "@/components/UI";
import { cn } from "@/lib/utils";

function BrandMark({ dark = false }: { dark?: boolean }) {
  const { shortName, institution, logoText, logoImage } = siteContent.branding;

  return (
    <Link href="/" className="flex items-center gap-3">
      {logoImage ? (
        <img
          src={logoImage}
          alt={siteContent.name}
          className="h-9 w-9 rounded-md object-contain"
        />
      ) : (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-[10px] font-semibold tracking-wider text-white">
          {logoText}
        </span>
      )}
      <span className="leading-tight">
        <span
          className={cn(
            "block text-sm font-bold tracking-tight",
            dark ? "text-white" : "text-foreground"
          )}
        >
          {shortName}
        </span>
        <span
          className={cn(
            "block text-[11px] font-medium",
            dark ? "text-white/65" : "text-muted"
          )}
        >
          {institution}
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="relative z-40 bg-background">
      <Container className="flex h-20 items-center justify-between gap-6">
        <BrandMark />

        <div className="hidden items-center gap-8 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-1 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-primary"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <ButtonLink href={siteContent.navCta.href} variant="primary">
            {siteContent.navCta.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:bg-foreground/5 md:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>
      </Container>

      <div
        aria-hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-50 bg-foreground text-white transition-all duration-200 md:hidden",
          menuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        )}
      >
        <Container className="flex h-20 items-center justify-between">
          <BrandMark dark />
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </Container>

        <Container className="pt-6 pb-10">
          <nav aria-label="Mobile" className="flex flex-col space-y-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-white/90 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-8">
            <ButtonLink
              href={siteContent.navCta.href}
              variant="primary"
              onClick={() => setMenuOpen(false)}
              className="w-full py-3"
            >
              {siteContent.navCta.label}
            </ButtonLink>
          </div>
        </Container>
      </div>
    </header>
  );
}
