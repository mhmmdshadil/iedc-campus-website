import { Section, SectionHeading } from "@/components/UI";

export default function GalleryPage() {
  return (
    <Section>
      <SectionHeading
        title="Gallery"
        subtitle="Placeholder page for photos and highlights from IEDC activities."
      />
      <p className="max-w-2xl text-sm text-muted sm:text-base">
        Add event photos to public/images/gallery/ and render them here.
      </p>
    </Section>
  );
}
