import { Lightbulb } from "lucide-react";
import { focusAreas, siteContent } from "@/data/content";
import { Card, Section, SectionHeading } from "@/components/UI";

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        title={siteContent.about.title}
        subtitle={siteContent.about.summary}
      />
    </Section>
  );
}

export function FocusAreas() {
  return (
    <Section id="focus-areas" className="border-y border-border bg-surface">
      <SectionHeading
        title="Focus Areas"
        subtitle="Core areas of activity (placeholder content)."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {focusAreas.map((area) => (
          <Card key={area.id}>
            <Lightbulb className="h-5 w-5 text-primary" />
            <h3 className="mt-3 text-lg font-semibold">{area.title}</h3>
            <p className="mt-2 text-sm text-muted">{area.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
