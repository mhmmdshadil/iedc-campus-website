import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { navLinks, siteContent } from "@/data/content";
import { Container } from "@/components/UI";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-10">
      <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-base font-semibold">{siteContent.name}</p>
          <p className="mt-1 text-sm text-muted">{siteContent.tagline}</p>
        </div>

        <div>
          <p className="text-sm font-semibold">Pages</p>
          <ul className="mt-2 space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2 text-sm text-muted">
          <p className="font-semibold text-foreground">Contact</p>
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0" />
            <span>{siteContent.contact.email}</span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0" />
            <span>{siteContent.contact.location}</span>
          </p>
        </div>
      </Container>

      <Container className="mt-8 border-t border-border pt-6 text-xs text-muted">
        <p>
          &copy; {new Date().getFullYear()} {siteContent.name}. Placeholder
          footer text.
        </p>
      </Container>
    </footer>
  );
}
