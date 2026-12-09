"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { SapphireHouse } from "@/data/sapphireHouses";

interface ConceptShowcaseProps {
  houses: SapphireHouse[];
}

export default function ConceptGallery({ houses }: ConceptShowcaseProps) {
  const [houseId, setHouseId] = useState<string>(houses[0]?.id ?? "");
  const [groupId, setGroupId] = useState<string>(houses[0]?.concept[0]?.id ?? "");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const houseIndex = Math.max(0, houses.findIndex((h) => h.id === houseId));
  const house = houses[houseIndex];
  const group = house?.concept.find((g) => g.id === groupId) ?? house?.concept[0];
  const images = group?.images ?? [];
  const houseCode = house?.code ?? "";

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((p) => (p === null ? null : (p - 1 + images.length) % images.length));
  }, [images.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((p) => (p === null ? null : (p + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  if (!house || !group) return null;

  const selectHouse = (id: string) => {
    const next = houses.find((h) => h.id === id);
    if (!next) return;
    setHouseId(id);
    // keep the same room if the new house has it, otherwise the first one
    setGroupId(next.concept.some((g) => g.id === groupId) ? groupId : next.concept[0].id);
    setLightboxIndex(null);
  };

  const [hero, ...rest] = images;
  const restCols = rest.length <= 2 ? "grid-cols-1" : "grid-cols-2";

  const tile = (src: string, idx: number, extra = "") => (
    <button
      key={src}
      type="button"
      onClick={() => setLightboxIndex(idx)}
      className={`group relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] focus:outline-none focus:ring-2 focus:ring-gold ${extra}`}
    >
      <Image
        src={src}
        alt={`${houseCode} ${group.title} – View ${idx + 1}`}
        fill
        sizes={idx === 0 ? "(max-width: 1024px) 100vw, 55vw" : "(max-width: 1024px) 50vw, 22vw"}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="absolute bottom-2 left-2 rounded-full bg-charcoal/80 px-2.5 py-0.5 text-[10px] font-medium text-warm-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
        {idx + 1}/{images.length}
      </span>
    </button>
  );

  return (
    <div id={`house-${house.id}`} className="scroll-mt-24">
      {/* House type switcher */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {houses.map((h, i) => {
          const active = h.id === house.id;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => selectHouse(h.id)}
              aria-pressed={active}
              className={`flex items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition-colors ${
                active
                  ? "border-gold bg-gold/10"
                  : "border-white/10 bg-white/[0.03] hover:border-gold/40"
              }`}
            >
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-gold">
                  House Type 0{i + 1} · {h.code}
                </span>
                <span className="mt-1 block font-serif text-xl font-bold text-warm-white">
                  {h.area} <span className="text-gold">sq.ft</span>{" "}
                  <span className="text-sm font-normal text-warm-white/60">({h.series})</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected house details + floor plan */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-warm-white/60">
          {house.config} · {house.facing} · UDS {house.uds} sq.ft · {house.toilets} Toilets
        </p>
        <a
          href={house.floorPlan}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start rounded-full border border-gold/40 px-4 py-1.5 text-xs font-bold text-gold transition-colors hover:bg-gold hover:text-charcoal sm:self-auto"
        >
          Floor Plan ↗
        </a>
      </div>

      {/* Room tabs */}
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {house.concept.map((g) => {
          const active = g.id === group.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setGroupId(g.id);
                setLightboxIndex(null);
              }}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? "border-gold bg-gold text-charcoal"
                  : "border-white/15 bg-white/[0.04] text-warm-white/75 hover:border-gold/50 hover:text-warm-white"
              }`}
            >
              {g.title}
              <span className={`ml-2 text-[11px] ${active ? "text-charcoal/70" : "text-warm-white/40"}`}>
                {g.images.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bento gallery: each image rendered once */}
      <div className="grid gap-3 lg:h-[420px] lg:grid-cols-[1.4fr_1fr]">
        <div className="relative aspect-[16/10] lg:aspect-auto lg:h-full">{hero && tile(hero, 0)}</div>
        {rest.length > 0 && (
          <div className={`grid gap-3 ${restCols} lg:h-full`}>
            {rest.map((src, i) =>
              tile(
                src,
                i + 1,
                `aspect-[16/10] lg:aspect-auto ${
                  rest.length === 3 && i === 2 ? "col-span-2" : ""
                }`
              )
            )}
          </div>
        )}
      </div>

      {/* Lightbox (portaled to document.body to escape section z-10 stacking context) */}
      {lightboxIndex !== null &&
        images[lightboxIndex] &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-sm"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${houseCode} ${group.title}`}
          >
            <div
              className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex shrink-0 items-center justify-between gap-3 text-xs sm:text-sm text-warm-white/85">
                <span className="truncate font-medium">
                  {houseCode} · {group.title} ({lightboxIndex + 1} / {images.length})
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="shrink-0 rounded-full border border-white/25 bg-white/5 px-3 py-1.5 text-xs font-semibold text-warm-white transition-colors hover:border-gold hover:text-gold"
                >
                  Close ✕
                </button>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center">
                <Image
                  src={images[lightboxIndex]}
                  alt={`${houseCode} ${group.title} – View ${lightboxIndex + 1}`}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 640px) 95vw, (max-width: 1280px) 90vw, 1024px"
                  className="max-h-[68dvh] w-auto max-w-full rounded-xl border border-white/15 bg-charcoal object-contain sm:max-h-[74dvh] sm:rounded-2xl"
                  priority
                />
              </div>

              {images.length > 1 && (
                <div className="mt-3 flex shrink-0 items-center justify-between gap-3 sm:mt-4">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-warm-white transition-colors hover:border-gold hover:text-gold sm:px-4 sm:text-sm"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-semibold text-warm-white transition-colors hover:border-gold hover:text-gold sm:px-4 sm:text-sm"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
