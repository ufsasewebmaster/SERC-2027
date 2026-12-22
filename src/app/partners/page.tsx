import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import { event } from "@/content/site";
import { productSponsors } from "@/content/partners";
import PartnerGrid from "@/components/PartnerGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Partners",
  description:
    "Meet the industry partners behind SASE SERC 2027, and learn how your company can recruit STEM students from across the Southeast at the University of Florida.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <PageHeader eyebrow="Partners" title="Industry Partners" color="bg-blush">
        <p>
          Our industry partners help bring SERC to life, creating opportunities
          for students to connect, learn, and grow.
        </p>
      </PageHeader>

      <section className="bg-paper px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-heading text-2xl font-bold sm:text-3xl">
            Our 2027 Industry Partners
          </h2>
          <PartnerGrid />

          <section
            aria-labelledby="product-sponsors-heading"
            // className="mt-16 border-t-2 border-dashed border-ink/25 pt-12 text-center"
            className="mt-16 text-center"
          >
            <h2
              id="product-sponsors-heading"
              className="font-heading text-2xl font-bold sm:text-3xl"
            >
              Product Sponsors
            </h2>
            <ul className="mt-8 flex flex-wrap justify-center gap-5 sm:gap-6">
              {productSponsors.map((sponsor, i) => {
                const logo = (
                  <div className="relative mx-auto size-24 sm:size-28">
                    <Image
                      src={sponsor.logo}
                      alt={sponsor.name}
                      fill
                      sizes="(min-width: 640px) 112px, 96px"
                      className="object-contain"
                    />
                  </div>
                );
                return (
                  <li
                    key={sponsor.name}
                    className={`sticker w-36 bg-white p-4 transition-transform duration-200 sm:w-44 sm:p-5 motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1 ${i % 2 === 0 ? "motion-safe:hover:-rotate-1 motion-safe:focus-within:-rotate-1" : "motion-safe:hover:rotate-1 motion-safe:focus-within:rotate-1"}`}
                  >
                    {sponsor.href ? (
                      <a
                        href={sponsor.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full"
                        aria-label={`${sponsor.name} website (opens in a new tab)`}
                      >
                        {logo}
                      </a>
                    ) : (
                      logo
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <p className="mx-auto mt-8 w-fit max-w-full rounded-full border-[3px] border-ink bg-star px-6 py-3 text-center text-lg font-semibold tracking-[0.02em] text-ink shadow-[4px_4px_0_var(--color-ink)] sm:text-xl">
            More partners coming soon!
          </p>

          <div className="sticker mx-auto mt-16 max-w-2xl bg-sky p-6 text-center sm:p-8">
            <h2 className="font-display text-2xl font-extrabold">
              Interested in Partnering?
            </h2>
            <p className="mt-2 text-lg">
              We&apos;d love to have you at SERC 2027!
            </p>
            <a
              href={`mailto:${event.partnershipEmail}?subject=SERC%202027%20Partnership`}
              className="btn mt-5 bg-paper"
            >
              Email {event.partnershipEmail}
            </a>
            <p className="mt-3 text-lg">
              or{" "}
              <a
                href={`mailto:${event.alternateContactEmail}?subject=SERC%202027%20Partnership`}
                className="font-semibold underline underline-offset-4"
              >
                {event.alternateContactEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
