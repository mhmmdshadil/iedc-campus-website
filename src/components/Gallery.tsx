import { Image as ImageIcon } from "lucide-react";
import { galleryData } from "@/data/content";
import { Card, Section, SectionHeading } from "@/components/UI";

export function Gallery() {
  return (
    <Section id="gallery" className="border-y border-border bg-surface">
      <SectionHeading
        title="Gallery"
        subtitle="Highlights from campus activities (placeholder items)."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galleryData.map((item) => (
          <Card key={item.id}>
            <div className="flex aspect-video items-center justify-center rounded-md border border-dashed border-border bg-surface text-muted">
              <ImageIcon className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.caption}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
