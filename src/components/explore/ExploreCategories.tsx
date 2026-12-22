import type { ExploreCategory, ExploreCategoryId } from "@/content/explore";

export function CategoryIcon({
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

export function ExploreCategoryControls({
  categories,
  activeId,
  onSelect,
}: {
  categories: ExploreCategory[];
  activeId: ExploreCategoryId;
  onSelect: (id: ExploreCategoryId) => void;
}) {
  return (
    <div
      aria-label="Explore categories"
      className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2"
    >
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelect(category.id)}
          aria-pressed={category.id === activeId}
          aria-controls="gnv-details"
          className={`flex min-h-14 items-center justify-center gap-2 rounded-2xl border-[3px] border-ink px-2 py-3 font-heading text-xs font-semibold shadow-[2px_2px_0_var(--color-ink)] transition-colors hover:bg-star sm:text-sm ${category.id === activeId ? category.color : "bg-paper"}`}
        >
          <CategoryIcon category={category.id} className="size-5 shrink-0" />
          {category.label}
        </button>
      ))}
    </div>
  );
}

export function ExploreCategoryDetails({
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
