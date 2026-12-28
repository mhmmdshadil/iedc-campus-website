import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/content";
import { ButtonLink, Section } from "@/components/UI";

export function Hero() {
  const { eyebrow, title, subtitle, primaryCta, secondaryCta } =
    siteContent.hero;

  return (
    <Section className="border-b border-border bg-surface py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-base text-muted sm:text-lg">{subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={primaryCta.href} variant="primary">
            {primaryCta.label}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={secondaryCta.href} variant="secondary">
            {secondaryCta.label}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
