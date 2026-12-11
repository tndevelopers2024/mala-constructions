"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  summary: string;
  image: string;
  tagline?: string;
  bio: Array<{ text: string; italicHighlight?: string; suffix?: string }>;
}

const teamMembers: TeamMember[] = [
  {
    id: "mr-manikandan",
    name: "Mr. Manikandan",
    role: "Founder & Chairman",
    summary:
      "The visionary behind our legacy of trust, quality and excellence.",
    image: "/images/team/mr-manikandan.jpg",
    tagline: "Building Dreams. Delivering Excellence.",
    bio: [
      {
        text: "Founded by Mr. Manikandan, Mala Constructions is built on a legacy of trust, quality and excellence. With its roots in the electrical industry since 1989 and a journey in construction since 1999, the company has evolved into a trusted name in residential, commercial and premium apartment developments.",
      },
      {
        text: "Driven by our founder’s vision and commitment to uncompromising quality, we combine innovative design, superior craftsmanship and transparent business practices to create spaces that stand the test of time.",
      },
      {
        text: "At Mala Constructions, we believe in building not just properties, but lasting relationships and a legacy for generations.",
      },
    ],
  },
  {
    id: "mrs-dhanya",
    name: "Mrs. Dhanya",
    role: "Co-Founder",
    summary:
      "The strength behind our financial discipline, people and values.",
    image: "/images/team/mrs-dhanya.jpg",
    bio: [
      {
        text: "The silent strength and backbone of Mala Constructions, Mrs. Dhanya has stood alongside Mr. Manikandan throughout the company's journey. Beyond overseeing accounts and financial management, she has always believed that the true strength of an organisation lies in its people.",
      },
      {
        text: "With her compassionate leadership and personal commitment to employee welfare, she has nurtured a workplace where every individual feels valued, respected and supported. Her unwavering dedication, financial discipline and caring nature continue to shape the culture and success of Mala Constructions.",
      },
      {
        text: "She is not just a co-founder, but the heart behind the organisation.",
      },
    ],
  },
  {
    id: "mr-sabarish-manikandan",
    name: "Mr. Sabarish Manikandan",
    role: "Managing Director & CEO",
    summary:
      "Leading innovation, diversification and next-generation growth.",
    image: "/images/team/sabarish-manikandan.jpg",
    bio: [
      {
        text: "Representing the next generation of leadership at Mala Constructions, Sabarish Manikandan brings a progressive vision, entrepreneurial spirit and a passion for innovation to the organisation.",
      },
      {
        text: "Building upon the strong foundation established by the founders, he is spearheading the group's expansion beyond conventional construction into diversified ventures, including ",
        italicHighlight: "Stay by Mala’s, Modular Systems and Mala Realty",
        suffix:
          ", extending the group's expertise across premium hospitality, modular interiors and real estate development.",
      },
      {
        text: "With a strong focus on modern architecture, technological advancement, strategic growth and customer experience, his vision is to transform Mala into a diversified and distinguished brand while preserving its founding values of trust, quality and integrity.",
      },
      {
        text: "His ambition is not just to carry forward the legacy, but to redefine its possibilities for the generations to come.",
      },
    ],
  },
  {
    id: "ms-anjali",
    name: "Ms. Anjali",
    role: "Chief Financial Officer",
    summary:
      "Driving financial strategy, transparency and sustainable growth.",
    image: "/images/team/ms-anjali.jpg",
    bio: [
      {
        text: "Ms. Anjali leads the financial strategy of Mala Group, focusing on financial planning, investment management and sustainable business growth. With her analytical approach and commitment to financial discipline, she plays a key role in strengthening the group's financial foundation and supporting its expansion across diverse business verticals.",
      },
    ],
  },
];

function renderBioParagraph(
  paragraph: { text: string; italicHighlight?: string; suffix?: string },
  index: number
) {
  return (
    <p
      key={index}
      className="text-charcoal/80 text-[11.5px] leading-[1.45] sm:text-sm sm:leading-relaxed"
    >
      {paragraph.text}
      {paragraph.italicHighlight && (
        <em className="italic text-charcoal font-medium">
          {paragraph.italicHighlight}
        </em>
      )}
      {paragraph.suffix}
    </p>
  );
}

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    if (!selectedMember) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedMember(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMember]);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 xl:gap-9">
        {teamMembers.map((member, index) => (
          <motion.article
            key={member.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="h-full"
          >
            <button
              type="button"
              onClick={() => setSelectedMember(member)}
              className="group relative w-full h-full flex flex-col text-left rounded-2xl bg-gradient-to-b from-white/95 via-white/85 to-[#faf5e8]/90 border border-gold/20 p-4 sm:p-5 overflow-hidden transition-all duration-300 hover:from-white hover:to-[#fdf9ef] hover:border-gold/50 hover:shadow-[0_20px_44px_rgba(201,168,76,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
              aria-label={`View profile of ${member.name}`}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative w-full aspect-[4/4.2] overflow-hidden rounded-lg bg-gradient-to-b from-warm-white/60 to-white">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-gold-dark via-gold-light to-gold-dark" />
              </div>

              <div className="mt-5 flex flex-col flex-1">
                <h3 className="font-serif text-[22px] xl:text-2xl font-semibold text-charcoal leading-tight sm:min-h-[3.25rem] flex items-start">
                  {member.name}
                </h3>

                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-dark leading-snug sm:min-h-[2rem]">
                  {member.role}
                </p>

                <div className="my-3 h-px w-12 bg-gradient-to-r from-gold via-gold-light to-transparent" />

                <p className="text-sm text-soft-grey leading-relaxed flex-1">
                  {member.summary}
                </p>

                <span className="mt-5 pt-3 border-t border-charcoal/5 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal group-hover:text-gold-dark transition-colors">
                  View profile
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-gold-dark transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>
              </div>
            </button>
          </motion.article>
        ))}
      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/75 backdrop-blur-sm p-2.5 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedMember.name} — ${selectedMember.role}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl bg-gradient-to-br from-warm-white via-white to-[#f7f2e4] border border-gold/30 shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close profile dialog"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 hover:bg-white text-charcoal flex items-center justify-center border border-charcoal/10 shadow-sm transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>

              <div className="md:grid md:grid-cols-12">
                {/* Desktop portrait column */}
                <div className="hidden md:block md:col-span-5 relative min-h-[380px] bg-white border-r-[3px] border-gold">
                  <Image
                    src={selectedMember.image}
                    alt={`${selectedMember.name} — ${selectedMember.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>

                {/* Content column (includes compact portrait header on mobile) */}
                <div className="md:col-span-7 p-3.5 sm:p-6 md:p-8 flex flex-col justify-center">
                  {/* Mobile & tablet compact header */}
                  <div className="flex items-center gap-3 pr-9 md:hidden pb-2.5 mb-2.5 border-b border-gold/20">
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-lg overflow-hidden bg-white border-b-2 border-gold shadow-sm">
                      <Image
                        src={selectedMember.image}
                        alt={`${selectedMember.name} — ${selectedMember.role}`}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-gold-dark truncate">
                        {selectedMember.role}
                      </p>
                      <h3 className="mt-0.5 font-serif text-lg sm:text-xl font-bold text-charcoal leading-tight">
                        {selectedMember.name}
                      </h3>
                    </div>
                  </div>

                  {/* Desktop header */}
                  <div className="hidden md:block pr-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                      {selectedMember.role}
                    </p>
                    <h3
                      id="team-modal-title"
                      className="mt-1 font-serif text-2xl lg:text-3xl font-bold text-charcoal leading-tight"
                    >
                      {selectedMember.name}
                    </h3>
                    <div className="w-12 h-0.5 bg-gold my-4" />
                  </div>

                  <div className="space-y-2 sm:space-y-3">
                    {selectedMember.bio.map((paragraph, idx) =>
                      renderBioParagraph(paragraph, idx)
                    )}
                  </div>

                  {selectedMember.tagline && (
                    <p className="mt-3 sm:mt-5 pt-2.5 sm:pt-4 border-t border-gold/20 font-serif italic text-charcoal font-medium text-xs sm:text-sm md:text-base">
                      {selectedMember.tagline}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
