import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { About, FocusAreas } from "@/components/About";
import { Events } from "@/components/Events";
import { Gallery } from "@/components/Gallery";
import { Execom } from "@/components/Execom";
import { ButtonLink, Section } from "@/components/UI";
import { siteContent } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FocusAreas />
      <Events />
      <Gallery />
      <Execom />
      <Section id="cta" className="border-t border-border bg-surface">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight">
              {siteContent.cta.title}
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              {siteContent.cta.description}
            </p>
          </div>
          <ButtonLink href={siteContent.cta.buttonHref} variant="primary">
            {siteContent.cta.buttonLabel}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
