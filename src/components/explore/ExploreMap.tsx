import type { ExploreCategory, ExploreCategoryId } from "@/content/explore";
import { CategoryIcon } from "./ExploreCategories";

// Shift artwork and pins together, keeping the background in place.
const mapOffsetPercent = 3;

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
      <g transform={`translate(0 ${(-mapOffsetPercent / 100) * 640})`}>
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
      </g>
    </svg>
  );
}

export default function ExploreMap({
  categories,
  activeId,
  onSelect,
}: {
  categories: ExploreCategory[];
  activeId: ExploreCategoryId;
  onSelect: (id: ExploreCategoryId) => void;
}) {
  return (
    <div className="sticker overflow-hidden bg-paper">
      <div className="flex items-center justify-between gap-3 border-b-[3px] border-ink bg-kraft px-4 py-3 sm:px-5">
        <p className="font-heading text-sm font-bold tracking-wide">
          Explore Gainesville
        </p>
      </div>
      <div className="relative aspect-[6/5]">
        <IllustratedMap />
        {categories.map((category) => {
          const selected = category.id === activeId;
          let selectionClass = "hover:-translate-y-1";
          if (selected) selectionClass = "ring-4 ring-rust/25";
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelect(category.id)}
              aria-pressed={selected}
              aria-controls="gnv-details"
              aria-label={`Explore ${category.label}`}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-xl focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-rust"
              style={{
                left: `${category.pin.x}%`,
                top: `${category.pin.y - mapOffsetPercent}%`,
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
  );
}
