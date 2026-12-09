"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface AreaUnit {
  unit: string;
  area: string;
}

interface FloorLevel {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  image: string;
  units?: AreaUnit[];
  caption?: string;
}

const floorLevels: FloorLevel[] = [
  {
    id: "first-second",
    tabLabel: "First & Second Floor",
    title: "First & Second Floor Plan",
    subtitle: "Apartment (Type) 2 BHK & 2 TOILET",
    image: "/images/malas-kalpa/kalpa-floor-1-2-v2.jpg",
    units: [
      { unit: "FLAT - F1/S1", area: "882 SQ.FT" },
      { unit: "FLAT - F2/S2", area: "784 SQ.FT" },
      { unit: "FLAT - F3/S3", area: "975 SQ.FT" },
    ],
  },
  {
    id: "third",
    tabLabel: "Third Floor",
    title: "Third Floor Plan",
    subtitle: "Apartment (Type) 3 BHK & 3 TOILET",
    image: "/images/malas-kalpa/kalpa-floor-3-v2.jpg",
    units: [
      { unit: "FLAT - T1", area: "1285 SQ.FT" },
      { unit: "FLAT - T2", area: "1385 SQ.FT" },
    ],
  },
  {
    id: "stilt",
    tabLabel: "Stilt Floor",
    title: "Stilt Floor Plan",
    subtitle: "Covered Car Park & Driveway",
    image: "/images/malas-kalpa/kalpa-floor-stilt-v2.jpg",
    caption:
      "Conveniently planned car parking spaces with dedicated two-wheeler bays nearby.",
  },
];

export default function FloorPlanTabs() {
  const [activeId, setActiveId] = useState<string>(floorLevels[0].id);
  const activeFloor =
    floorLevels.find((level) => level.id === activeId) ?? floorLevels[0];

  return (
    <div className="space-y-8">
      {/* Level Selector Tabs */}
      <div
        className="flex flex-wrap justify-center gap-2 sm:gap-3"
        role="tablist"
        aria-label="Mala's Kalpa Floor Plans"
      >
        {floorLevels.map((level) => {
          const isActive = level.id === activeId;
          return (
            <button
              key={level.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(level.id)}
              className={`px-5 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-charcoal text-gold shadow-lg shadow-charcoal/15 border border-gold/40"
                  : "bg-white text-charcoal/70 border border-charcoal/10 hover:border-gold/40 hover:text-charcoal"
              }`}
            >
              {level.tabLabel}
            </button>
          );
        })}
      </div>

      {/* Active Floor Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFloor.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28 }}
          className="rounded-3xl bg-white border border-gold/20 shadow-xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-12 items-stretch">
            {/* Blueprint Image */}
            <div className="lg:col-span-8 bg-[#241c17] p-3 sm:p-5 md:p-6 flex items-center justify-center">
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#241c17]">
                <Image
                  src={activeFloor.image}
                  alt={activeFloor.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-contain"
                />
              </div>
            </div>

            {/* Area Statement & Details */}
            <div className="lg:col-span-4 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dark">
                  {activeFloor.subtitle}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-charcoal">
                  {activeFloor.title}
                </h3>
                <div className="w-12 h-0.5 bg-gold my-5" />

                {activeFloor.units ? (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-soft-grey mb-4">
                      Area Statement
                    </p>
                    <div className="space-y-3">
                      {activeFloor.units.map((item) => (
                        <div
                          key={item.unit}
                          className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-warm-white border border-gold/15"
                        >
                          <span className="font-semibold text-sm text-charcoal tracking-wide">
                            {item.unit}
                          </span>
                          <span className="font-serif text-lg font-bold text-gold-dark">
                            {item.area}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-soft-grey text-sm sm:text-base leading-relaxed">
                    {activeFloor.caption}
                  </p>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <a
                  href={activeFloor.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-charcoal hover:text-gold-dark transition-colors"
                >
                  Open Full Plan
                  <svg
                    className="w-4 h-4 text-gold-dark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
