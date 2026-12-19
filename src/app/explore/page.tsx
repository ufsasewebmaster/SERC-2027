import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ExploreGainesville from "@/components/ExploreGainesville";
import { event } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Explore Gainesville",
  description:
    "Plan your SERC 2027 visit: food, hotels, places to explore, and Reitz Union venue and parking information in Gainesville, Florida.",
  path: "/explore",
});

const venueTicketPath =
  "M16 2H544Q558 2 558 16V74A16 16 0 0 0 558 106V164Q558 178 544 178H16Q2 178 2 164V106A16 16 0 0 0 2 74V16Q2 2 16 2Z";

export default function ExplorePage() {
  return (
    <>
      <PageHeader
        eyebrow="Plan Your Visit"
        title="Explore Gainesville"
        color="bg-peach"
      >
        {/* <p>
          A few good stops for your SERC weekend. Pick a pin and take a look
          around!
        </p> */}
        <p>A few good stops for your SERC weekend.</p>
      </PageHeader>
      <section
        aria-label="Gainesville visitor guide"
        className="bg-paper px-4 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="relative mx-auto w-full max-w-[40rem] drop-shadow-[5px_5px_0_var(--color-ink)]">
            <div
              className="grid grid-cols-[7rem_minmax(0,1fr)] overflow-hidden bg-paper sm:grid-cols-[9.5rem_minmax(0,1fr)]"
              style={{ clipPath: "url(#venue-ticket-clip)" }}
            >
              <div
                aria-hidden="true"
                className="flex flex-col items-center justify-center gap-2 border-r-[3px] border-dashed border-ink bg-star px-2 py-4 text-center sm:px-4"
              >
                <svg
                  viewBox="0 0 80 80"
                  className="size-9 shrink-0 sm:size-16"
                  fill="none"
                  stroke="var(--color-ink)"
                  strokeWidth="3"
                  strokeLinejoin="round"
                >
                  <path d="M8 28 40 9l32 19Z" fill="var(--color-paper)" />
                  <rect
                    x="14"
                    y="28"
                    width="52"
                    height="39"
                    rx="2"
                    fill="var(--color-peach)"
                  />
                  <path
                    d="M24 35v24m16-24v24m16-24v24"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path d="M9 68h62M5 74h70" strokeLinecap="round" />
                  <circle
                    cx="40"
                    cy="22"
                    r="3"
                    fill="var(--color-star)"
                    strokeWidth="2"
                  />
                </svg>
                <span className="whitespace-pre-line text-center font-heading text-xs font-bold tracking-[0.08em] sm:w-full sm:whitespace-nowrap sm:text-xs sm:tracking-[0.15em]">
                  {event.name.replace(" ", "\n")}
                </span>
              </div>
              <div className="m-2 flex min-w-0 flex-col items-start gap-3 rounded-lg border border-ink/25 p-3 sm:m-3">
                <div className="min-w-0">
                  <p className="font-heading text-xs font-semibold tracking-[0.12em] text-rust uppercase sm:text-[0.9rem] sm:tracking-[0.18em]">
                    Conference Venue
                  </p>
                  <h2 className="mt-1 font-display text-base leading-tight font-extrabold sm:text-2xl">
                    J. Wayne Reitz Union
                  </h2>
                </div>
                <div className="flex w-full flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <p className="text-base text-rust sm:text-lg">
                    655 Reitz Union Dr
                  </p>
                  <a
                    href="https://maps.app.goo.gl/qJZ8iFeUQwFJLJgB6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full border-2 border-ink bg-cream px-2.5 py-1 text-[0.65rem] font-semibold transition-colors hover:bg-kraft sm:min-h-0 sm:text-xs"
                  >
                    Venue Directions <span aria-hidden="true">↗</span>
                    <span className="sr-only">
                      (opens Google Maps in a new tab)
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 560 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <clipPath
                  id="venue-ticket-clip"
                  clipPathUnits="objectBoundingBox"
                >
                  <path
                    d={venueTicketPath}
                    transform="scale(0.0017857143 0.0055555556)"
                  />
                </clipPath>
              </defs>
              <path
                d={venueTicketPath}
                fill="none"
                stroke="var(--color-ink)"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
          <ExploreGainesville />
        </div>
      </section>
    </>
  );
}
