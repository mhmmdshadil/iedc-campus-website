import { Mail, MapPin } from "lucide-react";
import { Card, Section, SectionHeading } from "@/components/UI";
import { siteContent } from "@/data/content";

export default function ContactPage() {
  return (
    <Section>
      <SectionHeading
        title="Contact"
        subtitle="Placeholder page for reaching out to the IEDC team."
      />
      <Card className="max-w-lg space-y-3 text-sm text-muted">
        <p className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-primary" />
          <span>{siteContent.contact.email}</span>
        </p>
        <p className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" />
          <span>{siteContent.contact.location}</span>
        </p>
      </Card>
    </Section>
  );
}
