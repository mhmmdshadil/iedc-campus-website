import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { eventsData, siteContent } from "@/data/content";
import { ButtonLink, Section, SectionHeading } from "@/components/UI";
import { cn } from "@/lib/utils";

export function Events() {
  const { eyebrow, title, ctaLabel, ctaHref } = siteContent.featuredEvents;

  return (
    <Section id="events" className="bg-surface">
      <SectionHeading eyebrow={eyebrow} title={title} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {eventsData.map((event) => {
          const isUpcoming = event.status === "upcoming";
          const actionHref = event.href ?? "/events";

          return (
            <article
              key={event.id}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-card"
            >
              <div
                className={cn(
                  "flex aspect-[16/10] w-full items-center justify-center overflow-hidden",
                  isUpcoming ? "bg-foreground" : "bg-surface"
                )}
              >
                {event.image ? (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span
                    className={cn(
                      "font-mono text-[11px] uppercase tracking-[0.14em]",
                      isUpcoming ? "text-white/55" : "text-muted"
                    )}
                  >
                    [ EVENT PHOTO ]
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em]">
                    {isUpcoming ? (
                      <>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-primary"
                        />
                        <span className="text-primary">UPCOMING</span>
                      </>
                    ) : (
                      <span className="text-muted">PAST EVENT</span>
                    )}
                  </p>

                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-foreground">
                    {event.title}
                  </h3>

                  <p className="mt-1 text-xs text-muted">
                    {event.date} · {event.venue}
                  </p>
                </div>

                <Link
                  href={actionHref}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-opacity hover:opacity-75"
                >
                  <span>{isUpcoming ? "View details" : "Read recap"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8">
        <ButtonLink
          href={ctaHref}
          variant="secondary"
          className="w-full sm:w-auto"
        >
          {ctaLabel}
        </ButtonLink>
      </div>
    </Section>
  );
}
