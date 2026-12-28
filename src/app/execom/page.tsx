import { Section, SectionHeading } from "@/components/UI";

export default function ExecomPage() {
  return (
    <Section>
      <SectionHeading
        title="Execom"
        subtitle="Placeholder page for the IEDC Executive Committee."
      />
      <p className="max-w-2xl text-sm text-muted sm:text-base">
        Add student leads, faculty coordinators, and team photos to
        public/images/team/ and render them here.
      </p>
    </Section>
  );
}
