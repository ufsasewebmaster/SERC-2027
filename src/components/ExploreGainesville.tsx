"use client";

import { useRef, useState } from "react";
import {
  exploreCategories,
  type ExploreCategory,
  type ExploreCategoryId,
} from "@/content/explore";

function CategoryIcon({
  category,
  className = "size-6",
}: {
  category: ExploreCategoryId;
  className?: string;
}) {
  let artwork;
  switch (category) {
    case "eat":
      artwork = (
        <>
          <path d="M5 3v6m3-6v6M3 3v6c0 4 7 4 7 0M6.5 12v9M18 3c-4 4-4 9 0 9h2M20 3v18" />
        </>
      );
      break;
    case "stay":
      artwork = (
        <>
          <path d="M3 18V7m18 11V9M3 15h18M3 19v2m18-2v2M3 9h18v6H3Z" />
          <path d="M6 9V6h5v3" />
        </>
      );
      break;
    case "explore":
      artwork = (
        <>
          <path d="m12 2-7 9h4l-5 6h16l-5-6h4ZM12 17v5M3 22h18" />
        </>
      );
      break;
    case "parking":
      artwork = (
        <>
          <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </>
      );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {artwork}
    </svg>
  );
}

function IllustratedMap() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 760 640"
      className="absolute inset-0 h-full w-full"
      fill="none"
      stroke="var(--color-ink)"
      strokeWidth="3"
      strokeLinejoin="round"
    >
      <defs>
        <pattern
          id="gnv-paper-dots"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="4"
            cy="4"
            r="1"
            fill="var(--color-sage-deep)"
            stroke="none"
            opacity=".16"
          />
        </pattern>
        <g id="gnv-tree">
          <path d="M0 12v28" stroke="var(--color-rust)" />
          <path
            d="M0-16c-26 0-31 35-8 39 2 15 24 13 25-2 21-10 8-37-9-34Z"
            fill="var(--color-sage)"
          />
        </g>
      </defs>
      <path
        d="M0 0h760v640H0Z"
        fill="color-mix(in srgb, var(--color-sage) 30%, var(--color-paper))"
        stroke="none"
      />
      <path d="M0 0h760v640H0Z" fill="url(#gnv-paper-dots)" stroke="none" />
      <path
        d="M-30 288c175-80 220 82 391 10S582 215 790 298M360-20c-78 153 67 213 9 344s39 193-17 336"
        stroke="var(--color-cream)"
        strokeWidth="45"
      />
      <path
        d="M-30 288c175-80 220 82 391 10S582 215 790 298M360-20c-78 153 67 213 9 344s39 193-17 336"
        stroke="var(--color-rust)"
        strokeWidth="2"
        strokeDasharray="9 11"
        opacity=".45"
      />
      <path
        d="M174 230Q100 334 190 441M557 226Q664 339 562 449"
        stroke="var(--color-paper)"
        strokeWidth="12"
        strokeDasharray="1 22"
        strokeLinecap="round"
      />
      <path
        d="M399 344c-39-20-76 10-60 42 12 25 80 2 78 31-3 35 81 29 88-2 6-27-57-46-53-61 4-21-29-28-53-10Z"
        fill="var(--color-sky)"
        stroke="var(--color-slate)"
        strokeWidth="2"
      />
      <path
        d="M365 373h32m32 25h25"
        stroke="var(--color-paper)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Hotel */}
      <g transform="translate(492 105)">
        <rect
          x="8"
          y="20"
          width="115"
          height="103"
          rx="6"
          fill="var(--color-sky)"
        />
        <path d="M0 20 65-5 132 20Z" fill="var(--color-paper)" />
        <rect
          x="51"
          y="82"
          width="29"
          height="41"
          rx="3"
          fill="var(--color-paper)"
        />
        {[25, 55, 85].map((x) => (
          <g key={x}>
            <rect
              x={x}
              y="39"
              width="14"
              height="18"
              rx="2"
              fill="var(--color-star)"
            />
            <rect
              x={x}
              y="65"
              width="14"
              height="10"
              rx="2"
              fill="var(--color-paper)"
            />
          </g>
        ))}
        <path d="M-5 125h143" strokeLinecap="round" />
      </g>
      {/* Cafe */}
      <g transform="translate(127 375)">
        <rect
          x="0"
          y="28"
          width="125"
          height="92"
          rx="5"
          fill="var(--color-peach)"
        />
        <path d="M-7 28h139L116 0H9Z" fill="var(--color-blush)" />
        <path
          d="M10 4v23m27-23v23m27-23v23m27-23v23m24-23v23"
          stroke="var(--color-paper)"
          strokeWidth="12"
        />
        <rect
          x="15"
          y="54"
          width="39"
          height="44"
          rx="3"
          fill="var(--color-sky)"
        />
        <rect
          x="76"
          y="51"
          width="30"
          height="69"
          rx="3"
          fill="var(--color-paper)"
        />
        <path d="M-9 122h143" strokeLinecap="round" />
      </g>
      {/* Conference building */}
      <g transform="translate(116 108)">
        <path d="M0 49 77 9l76 40Z" fill="var(--color-star)" />
        <rect
          x="12"
          y="49"
          width="130"
          height="70"
          rx="4"
          fill="var(--color-paper)"
        />
        <path
          d="M31 58v52m30-52v52m32-52v52m30-52v52"
          stroke="var(--color-peach)"
          strokeWidth="12"
        />
        <path d="M0 122h154" strokeWidth="6" />
        <path d="M77 9V-15m0 0h28L94-3H77" fill="var(--color-blush)" />
      </g>
      {/* Park */}
      <path
        d="M478 458c10-81 129-112 176-38s-19 89-72 87-109 10-104-49Z"
        fill="var(--color-sage)"
        stroke="none"
      />
      <use href="#gnv-tree" x="522" y="397" />
      <use href="#gnv-tree" x="606" y="397" />
      <use href="#gnv-tree" x="644" y="443" />
      <use href="#gnv-tree" x="71" y="88" />
      <use href="#gnv-tree" x="72" y="380" />
      <use href="#gnv-tree" x="682" y="163" />
      <use href="#gnv-tree" x="442" y="530" />
      <g transform="translate(550 436)">
        <path
          d="M0 0h51v8H0Zm0 14h51v8H0ZM7 22v14m37-14v14"
          fill="var(--color-kraft)"
        />
      </g>
      <g transform="translate(686 551)" stroke="var(--color-rust)">
        <path d="M0 0v46m-8-30L0 0l8 16" />
        <text
          x="0"
          y="-10"
          stroke="none"
          fill="var(--color-rust)"
          textAnchor="middle"
          fontSize="17"
          fontFamily="var(--font-heading)"
        >
          N
        </text>
      </g>
      <path
        d="m446 105 3 8 8 2-8 3-3 8-3-8-8-3 8-2Zm-95 415 3 8 8 2-8 3-3 8-3-8-8-3 8-2Z"
        fill="var(--color-star)"
        strokeWidth="2"
      />
    </svg>
  );
}

function CategoryDetails({
  category,
  headingId,
}: {
  category: ExploreCategory;
  headingId: string;
}) {
  return (
    <div className="lg:absolute lg:inset-0 lg:flex lg:flex-col">
      <div
        className={`flex items-center gap-3 border-b-[3px] border-ink p-5 sm:p-6 lg:shrink-0 ${category.color}`}
      >
        <div className="flex shrink-0 items-center gap-3">
          <CategoryIcon category={category.id} className="size-7 shrink-0" />
          <h2
            id={headingId}
            className="font-heading text-xl font-bold sm:text-2xl"
          >
            {category.label}
          </h2>
        </div>
        {category.parkingNote && (
          <p className="min-w-0 text-left text-sm leading-[14px] sm:leading-4">
            {category.parkingNote.summary}{" "}
            <span className="lg:block">{category.parkingNote.reminder}</span>
          </p>
        )}
      </div>
      <div
        className="p-5 sm:p-6 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain"
        tabIndex={0}
        role="region"
        aria-label={`${category.label} locations`}
      >
        <ul className="space-y-4">
          {category.places.map((place) => (
            <li
              key={place.name}
              className="rounded-2xl border-2 border-ink/30 bg-paper p-4"
            >
              {place.tag && (
                <p className="font-heading text-sm font-semibold text-rust">
                  {place.tag}
                </p>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-lg font-bold">{place.name}</h3>
                {place.badge && (
                  <span className="rounded-full border-2 border-ink bg-star px-2.5 py-0.5 text-sm font-semibold">
                    {place.badge}
                  </span>
                )}
              </div>
              {place.description && (
                <p className="mt-2 leading-relaxed">{place.description}</p>
              )}
              <p className="mt-3 text-lg text-rust">{place.location}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
                {place.booking && (
                  <a
                    href={place.booking.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1 rounded-full border-2 border-ink bg-sky px-3 py-1.5 hover:bg-star"
                    aria-label={`${place.booking.label} at ${place.name} (opens in a new tab)`}
                  >
                    {place.booking.label} <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1 rounded-full border-2 border-ink bg-cream px-3 py-1.5 hover:bg-star"
                  aria-label={`Get directions to ${place.name} (opens Google Maps in a new tab)`}
                >
                  Get Directions <span aria-hidden="true">↗</span>
                </a>
                {place.website && (
                  <a
                    href={place.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-rust"
                    aria-label={`${place.name} official website (opens in a new tab)`}
                  >
                    Official Website
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ExploreGainesville() {
  const [activeId, setActiveId] = useState<ExploreCategoryId>("parking");
  const detailsRef = useRef<HTMLElement>(null);
  const active = exploreCategories.find(
    (category) => category.id === activeId,
  )!;

  function selectCategory(id: ExploreCategoryId) {
    setActiveId(id);
    if (!window.matchMedia("(max-width: 1023px)").matches) return;

    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      detailsRef.current?.scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    });
  }

  return (
    <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
      <div className="min-w-0">
        <div className="sticker overflow-hidden bg-paper">
          <div className="flex items-center justify-between gap-3 border-b-[3px] border-ink bg-kraft px-4 py-3 sm:px-5">
            <p className="font-heading text-sm font-bold tracking-wide">
              Explore Gainesville
            </p>
          </div>
          <div className="relative aspect-[6/5]">
            <IllustratedMap />
            {exploreCategories.map((category) => {
              const selected = category.id === activeId;
              let selectionClass = "hover:-translate-y-1";
              if (selected) selectionClass = "ring-4 ring-rust/25";
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => selectCategory(category.id)}
                  aria-pressed={selected}
                  aria-controls="gnv-details"
                  aria-label={`Explore ${category.label}`}
                  className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-xl focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-rust"
                  style={{
                    left: `${category.pin.x}%`,
                    top: `${category.pin.y}%`,
                  }}
                >
                  <span
                    className={`grid size-11 place-items-center rounded-full border-[3px] border-ink shadow-[2px_3px_0_var(--color-ink)] transition-transform motion-reduce:transition-none sm:size-14 ${category.color} ${selectionClass}`}
                  >
                    <CategoryIcon
                      category={category.id}
                      className="size-6 sm:size-7"
                    />
                  </span>
                  <span className="mt-1 rounded-full border-2 border-ink bg-paper px-2 py-1 font-heading text-[0.65rem] font-semibold whitespace-nowrap sm:px-3 sm:text-sm">
                    {category.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div
          aria-label="Explore categories"
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2"
        >
          {exploreCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => selectCategory(category.id)}
              aria-pressed={category.id === activeId}
              aria-controls="gnv-details"
              className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border-[3px] border-ink px-2 py-3 font-heading text-xs font-semibold shadow-[2px_2px_0_var(--color-ink)] transition-colors hover:bg-star sm:text-sm ${category.id === activeId ? category.color : "bg-paper"}`}
            >
              <CategoryIcon
                category={category.id}
                className="size-5 shrink-0"
              />
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <section
        ref={detailsRef}
        id="gnv-details"
        className="sticker relative min-h-0 min-w-0 self-stretch overflow-hidden bg-paper"
        aria-labelledby="gnv-details-title"
      >
        <CategoryDetails
          key={active.id}
          category={active}
          headingId="gnv-details-title"
        />
      </section>
    </div>
  );
}
