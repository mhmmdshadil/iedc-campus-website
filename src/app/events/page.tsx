import { Section, SectionHeading } from "@/components/UI";

export default function EventsPage() {
  return (
    <Section>
      <SectionHeading
        title="Events"
        subtitle="Placeholder page for upcoming and past IEDC events."
      />
      <p className="max-w-2xl text-sm text-muted sm:text-base">
        Use this route to list workshops, ideathons, speaker sessions, and
        registration details.
      </p>
    </Section>
  );
}
