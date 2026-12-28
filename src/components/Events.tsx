import { Calendar } from "lucide-react";
import { eventsData } from "@/data/content";
import { Card, Section, SectionHeading } from "@/components/UI";

export function Events() {
  return (
    <Section id="events">
      <SectionHeading
        title="Events"
        subtitle="Upcoming and past campus sessions (placeholder data)."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {eventsData.map((event) => (
          <Card key={event.id}>
            <div className="flex items-center justify-between text-xs text-muted">
              <span className="font-medium text-primary">{event.category}</span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {event.date}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-semibold">{event.title}</h3>
            <p className="mt-2 text-sm text-muted">{event.summary}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
