"use client";

import { useRef, useState } from "react";
import { exploreCategories, type ExploreCategoryId } from "@/content/explore";
import ExploreMap from "./explore/ExploreMap";
import {
  ExploreCategoryControls,
  ExploreCategoryDetails,
} from "./explore/ExploreCategories";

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
        <ExploreMap
          categories={exploreCategories}
          activeId={activeId}
          onSelect={selectCategory}
        />
        <ExploreCategoryControls
          categories={exploreCategories}
          activeId={activeId}
          onSelect={selectCategory}
        />
      </div>

      <section
        ref={detailsRef}
        id="gnv-details"
        className="sticker relative min-h-0 min-w-0 self-stretch overflow-hidden bg-paper"
        aria-labelledby="gnv-details-title"
      >
        <ExploreCategoryDetails
          key={active.id}
          category={active}
          headingId="gnv-details-title"
        />
      </section>
    </div>
  );
}
