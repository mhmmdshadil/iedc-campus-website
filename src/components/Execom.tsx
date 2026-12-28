import { Users } from "lucide-react";
import { execomData } from "@/data/content";
import { Card, Section, SectionHeading } from "@/components/UI";

export function Execom() {
  return (
    <Section id="execom">
      <SectionHeading
        title="Execom"
        subtitle="Student executive committee members (placeholder profiles)."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {execomData.map((member) => (
          <Card key={member.id}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-muted">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="mt-3 text-base font-semibold">{member.name}</h3>
            <p className="text-sm font-medium text-primary">{member.role}</p>
            <p className="mt-1 text-xs text-muted">{member.department}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
