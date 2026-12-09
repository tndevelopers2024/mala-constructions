import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import SpecsExplorer from "../signature-sapphire/SpecsExplorer";
import FloorPlanTabs from "./FloorPlanTabs";

export const metadata: Metadata = {
  title: "Mala's Kalpa | Eight Premium Apartments in MMDA Colony",
  description:
    "Mala’s Kalpa is an exclusive boutique development featuring eight premium apartments on 1st Main Road, MMDA Colony, Mathur, Chennai.",
  openGraph: {
    title: "Mala's Kalpa | Your Final Opportunity to Own a Luxurious Lifestyle",
    description:
      "Exclusive boutique development featuring eight premium 2 BHK & 3 BHK apartments on 1st Main Road, MMDA Colony.",
    images: [
      "https://mala-constructions.vercel.app/images/open-graph/open-graph-by-mala-constructions.webp",
    ],
  },
};

const keyFeatures = [
  {
    label: "Security Systems",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  },
  {
    label: "Auto Genset Backup",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  },
  {
    label: "East Facing",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><circle cx="12" cy="12" r="4"/><path d="m12 2 1 1"/><path d="m12 21 1 1"/><path d="m2 12 1 1"/><path d="m21 12 1 1"/></svg>`,
  },
  {
    label: "Lift",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="m7 10 5-5 5 5"/><path d="m7 14 5 5 5-5"/></svg>`,
  },
  {
    label: "Covered Car Park",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-8 h-8"><circle cx="12" cy="12" r="10"/><path d="M9 17V7h3.3a3 3 0 1 1 0 6H9"/></svg>`,
  },
];

const specs = [
  {
    title: "Structure & General",
    details: [
      "RCC Framed structure with Pile Foundation",
      "Plans and Drawings as per Vaasthu",
      "Aesthetic Elevation Design",
      "Pest control treatment as per IS specifications",
      "6 Passengers lift facility",
      "Suitable capacity Back-up Generator to cover common lighting, pumps sets & apartment essential points as same as all portions",
      "Common lighting arrangement",
      "Headroom Door with M.S grill gate for additional security",
      "Granite for staircase steps",
      "All around compound wall with proper height",
      "RCC Underground sump with 12000 liter capacity for metro water",
      "Individual EB connection & Common Metro water connection",
      "Automation for bore water and metro water",
    ],
  },
  {
    title: "Carpentry",
    details: [
      "Teak wood or ABS main doors with smart lock – Mala’s standard design",
      "UPVC windows and ventilators",
      "Flush doors with Teak wood frames for bedrooms",
      "Granite frames and wpc door for bathrooms",
    ],
  },
  {
    title: "Electrical",
    details: [
      "Three Phase power supply with control panel board arrangement",
      "15 amps AC point to all Bedrooms",
      "15 amps Geyser point to Bathrooms",
      "GM & Orbit for wiring",
      "CCTV camera at all strategic locations & smart system for lift lobby entrance",
    ],
  },
  {
    title: "Flooring",
    details: [
      "Vitrified Tiles of size 6'x4' for living room, 4’x2’ for bedrooms and kitchen",
      "Glazed Tiles for Bathroom upto ceiling and kitchen walls – 4‘x2’",
      "Anti skid flooring tiles for bathrooms – 2’x2 matt finish tiles",
      "Crystal black Granite top for kitchen platform",
    ],
  },
  {
    title: "Sanitary",
    details: [
      "European Water Closets (Somany, Essco jaguar) for all toilets",
      "Branded CP fittings (Parryware, Jaquar)",
      "Wash basins (Parryware, Jaquar)",
      "CPVC pipes for Hot & Cold line (Astral, Aashirwad, Finolex)",
      "Divertor with Shower (Parryware, Jaquar)",
    ],
  },
  {
    title: "Painting",
    details: [
      "Putty finish for interior walls with Birla wall putty",
      "Asian royale matt for interior walls",
      "Apex Ultima shield for Exterior walls",
      "Enamel paint finish for Ms Doors on top floor and Window grills",
    ],
  },
];

export default function MalasKalpaPage() {
  return (
    <div className="bg-warm-white selection:bg-gold selection:text-charcoal overflow-x-hidden">
      {/* Split Architectural Hero */}
      <section className="relative bg-charcoal text-warm-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,168,76,0.16),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(120,85,55,0.22),_transparent_55%)]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/25">
                <span className="w-2 h-2 rounded-full bg-gold" />
                <span className="text-gold uppercase tracking-[0.25em] text-[10px] sm:text-xs font-bold">
                  MALA • SINCE 1999
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight leading-[1.05]">
                Mala’s <span className="text-gold">Kalpa</span>
              </h1>

              <p className="text-xl sm:text-2xl font-serif text-warm-white/90 leading-snug max-w-xl">
                Your Final Opportunity to Own a Luxurious Lifestyle
              </p>

              <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-gold/80 font-medium pt-1">
                Transforming Spaces Since 1999 From Land to Landmark
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-3">
                <Link
                  href="#floor-plans"
                  className="inline-flex items-center justify-center px-8 py-4 bg-gold text-charcoal font-bold text-xs sm:text-sm uppercase tracking-widest rounded hover:bg-gold-light transition-all duration-300"
                >
                  View Floor Plans
                </Link>
                <Link
                  href="#site-contact"
                  className="inline-flex items-center justify-center px-8 py-4 border border-warm-white/25 text-warm-white font-bold text-xs sm:text-sm uppercase tracking-widest rounded hover:border-gold hover:bg-white/5 transition-all duration-300"
                >
                  Site &amp; Contact
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-square max-w-xl mx-auto rounded-2xl overflow-hidden border border-gold/25 shadow-2xl">
                <Image
                  src="/images/malas-kalpa/kalpa-exterior-dusk.jpg"
                  alt="Mala's Kalpa architectural exterior"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Project */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden bg-white border border-gold/20 shadow-xl">
                <Image
                  src="/images/malas-kalpa/kalpa-exterior-daylight.jpg"
                  alt="Mala's Kalpa facade view"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                title="About the Project"
                subtitle="1st Main Road, MMDA Colony"
                center={false}
              />

              <div className="space-y-5 text-soft-grey text-base sm:text-lg leading-relaxed">
                <p>
                  Mala’s Kalpa is an exclusive boutique development featuring
                  eight premium apartments, thoughtfully designed for
                  comfortable and contemporary family living.
                </p>
                <p>
                  Located on 1st Main Road, MMDA Colony, it marks Mala’s first
                  premium apartment development in the neighbourhood. Each
                  residence is carefully planned to enhance natural light,
                  ventilation, privacy and spaciousness.
                </p>
                <p>
                  With elegant architecture, quality construction and essential
                  modern amenities, Mala’s Kalpa offers a refined lifestyle and
                  lasting value-built with the trust and attention to detail
                  that define Mala.
                </p>
              </div>

              {/* 5 Key Features Strip */}
              <div className="mt-10 rounded-2xl bg-charcoal text-warm-white p-6 sm:p-8 border border-gold/20 shadow-lg">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 text-center">
                  {keyFeatures.map((feature) => (
                    <div
                      key={feature.label}
                      className="flex flex-col items-center justify-center gap-3"
                    >
                      <div
                        className="text-gold"
                        dangerouslySetInnerHTML={{ __html: feature.icon }}
                      />
                      <span className="text-xs font-semibold tracking-wide text-warm-white/90 leading-snug">
                        {feature.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floor Plans */}
      <section
        id="floor-plans"
        className="py-20 md:py-28 bg-white border-y border-gold/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Floor Plans"
            subtitle="First & Second Floor Plan (2 BHK & 2 Toilet), Third Floor Plan (3 BHK & 3 Toilet), and Stilt Floor Plan"
          />
          <FloorPlanTabs />
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 md:py-28 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-8">
              <SectionHeading
                title="Technical Specifications"
                subtitle="Crafted with precision across structure, carpentry, electrical, flooring, sanitary, and painting."
                center={false}
              />
            </div>
            <div className="lg:col-span-4 hidden lg:block">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 bg-white shadow-md">
                <Image
                  src="/images/malas-kalpa/kalpa-elevation-showcase.jpg"
                  alt="Mala's Kalpa architectural elevation detail"
                  fill
                  sizes="320px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <SpecsExplorer specs={specs} />
        </div>
      </section>

      {/* About Us & Site Address */}
      <section
        id="site-contact"
        className="py-20 md:py-28 bg-charcoal text-warm-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(201,168,76,0.08),_transparent_55%)]" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* About Us from Brochure */}
            <div className="lg:col-span-7">
              <SectionHeading
                title="About us"
                subtitle="MALA • SINCE 1999"
                light
                center={false}
              />
              <div className="space-y-4 text-warm-white/75 text-sm sm:text-base leading-relaxed">
                <p>
                  Founded in 1989 as an electrical company, Mala built its
                  reputation on reliability, quality and integrity. In 1999, we
                  expanded into construction, bringing the same technical
                  expertise and commitment to every project.
                </p>
                <p>
                  Since then, we have delivered over 100 residential buildings,
                  50 villas and 25 commercial spaces, along with five apartment
                  developments across Chennai.
                </p>
                <p>
                  <strong className="text-warm-white font-semibold">
                    Our recent Kolathur projects-Mala’s Signature and Mala’s
                    Sapphire-reached a significant milestone, with all 12
                    apartments sold during construction.
                  </strong>
                </p>
                <p>
                  Backed by experienced engineers, designers and skilled
                  professionals, we create thoughtfully planned spaces with
                  uncompromising quality, precise execution and lasting value.
                </p>
                <p className="text-gold font-medium">
                  More than three decades of experience. Hundreds of completed
                  spaces. One enduring commitment-building with trust, quality
                  and purpose.
                </p>
              </div>
            </div>

            {/* Contact & Site Address Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-charcoal-light/80 border border-gold/25 p-6 sm:p-8 shadow-2xl space-y-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-2">
                    Corporate Office
                  </p>
                  <p className="text-warm-white text-sm sm:text-base leading-relaxed">
                    6, Shanthi Nagar, 1st Main Road, Kolathur, Chennai-600 099
                  </p>
                </div>

                <div className="h-px bg-white/10" />

                <div className="space-y-2 text-sm sm:text-base">
                  <p className="text-warm-white/90">
                    <span className="text-gold font-semibold">Phone: </span>
                    <a
                      href="tel:9840264993"
                      className="hover:text-gold transition-colors"
                    >
                      9840264993
                    </a>
                    ,{" "}
                    <a
                      href="tel:9789931141"
                      className="hover:text-gold transition-colors"
                    >
                      9789931141
                    </a>
                  </p>
                  <p className="text-warm-white/90 break-all">
                    <span className="text-gold font-semibold">Email: </span>
                    <a
                      href="mailto:malaconstructionschennai@gmail.com"
                      className="hover:text-gold transition-colors"
                    >
                      malaconstructionschennai@gmail.com
                    </a>
                  </p>
                  <p className="text-warm-white/90">
                    <span className="text-gold font-semibold">Web: </span>
                    www.malaconstructions.com
                  </p>
                </div>

                <div className="h-px bg-white/10" />

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  <div className="relative w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-white p-1.5">
                    <Image
                      src="/images/malas-kalpa/kalpa-site-qr.png"
                      alt="Mala's Kalpa Site Location QR Code"
                      fill
                      sizes="96px"
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold mb-1.5">
                      Site Address
                    </p>
                    <p className="text-warm-white/85 text-sm leading-relaxed">
                      Plot No: 462, No.19, 1st Main Road, MMDA, Mathur, Chennai
                      - 600 068
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="block w-full text-center px-6 py-3.5 bg-gold text-charcoal font-bold text-xs sm:text-sm uppercase tracking-widest rounded hover:bg-gold-light transition-colors"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
