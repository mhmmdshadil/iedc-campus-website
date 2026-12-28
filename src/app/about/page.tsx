import { Section, SectionHeading } from "@/components/UI";

export default function AboutPage() {
  return (
    <Section>
      <SectionHeading
        title="About IEDC"
        subtitle="Placeholder page for the college Innovation and Entrepreneurship Development Cell."
      />
      <p className="max-w-2xl text-sm text-muted sm:text-base">
        Replace this placeholder content with the official mission, vision, and
        history of your college IEDC.
      </p>
    </Section>
  );
}
