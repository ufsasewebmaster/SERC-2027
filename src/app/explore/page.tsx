import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ExploreGainesville from "@/components/ExploreGainesville";
import { directionsUrl } from "@/content/explore";
import { event } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Explore Gainesville",
  description:
    "Plan your SERC 2027 visit: food, hotels, places to explore, and Reitz Union venue and parking information in Gainesville, Florida.",
  path: "/explore",
});

export default function ExplorePage() {
  return (
    <>
      <PageHeader
        eyebrow="Plan Your Visit"
        title="Explore Gainesville"
        color="bg-peach"
      >
        <p>
          A few good stops for your SERC weekend. Pick a pin and take a look
          around!
        </p>
      </PageHeader>
      <section
        aria-label="Gainesville visitor guide"
        className="bg-paper px-4 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="sticker flex flex-col gap-5 bg-cream p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="mt-2 font-heading text-xl font-bold sm:text-2xl">
                Meet Us at the Reitz Union
              </h2>
              <p className="mt-1 text-lg">
                655 Reitz Union Drive, Gainesville, FL
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href={directionsUrl(
                  "Reitz Union 655 Reitz Union Drive Gainesville FL",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-star text-sm"
              >
                Venue Directions{" "}
                <span className="sr-only">
                  (opens Google Maps in a new tab)
                </span>
              </a>
              <a
                href="https://union.ufl.edu/location-and-parking/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-paper text-sm"
              >
                UF Parking Guide{" "}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
          <ExploreGainesville />
        </div>
      </section>
    </>
  );
}
