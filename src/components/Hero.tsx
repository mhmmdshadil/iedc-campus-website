import { siteContent } from "@/data/content";
import { ButtonLink, Section } from "@/components/UI";

export function Hero() {
  const { eyebrow, title, subtitle, primaryCta } = siteContent.hero;
  const { heroIllustration, heroIllustrationAlt } = siteContent.branding;

  return (
    <Section className="bg-background pt-6 pb-14 sm:pt-10 sm:pb-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-eyebrow">
            {eyebrow}
          </p>
          <h1 className="mt-4 whitespace-pre-line text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {subtitle}
          </p>
          <div className="mt-7">
            <ButtonLink
              href={primaryCta.href}
              variant="primary"
              className="w-full sm:w-auto"
            >
              {primaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6 lg:flex lg:justify-end">
          <div className="w-full overflow-hidden rounded-2xl bg-foreground lg:max-w-[460px]">
            <img
              src={heroIllustration}
              alt={heroIllustrationAlt}
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
