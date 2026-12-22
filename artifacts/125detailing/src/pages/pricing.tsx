import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "wouter";
import { SEO } from "@/components/seo";

type PriceItem = {
  name: string;
  description: string;
  sedan: string;
  truck: string;
};

const priceGroups: { title: string; items: PriceItem[] }[] = [
  {
    title: "Detailing Services",
    items: [
      {
        name: "Basic maintenance",
        description: "Hand wash, wheels, tires, light vacuum, wipe-down and glass.",
        sedan: "$75",
        truck: "$100",
      },
      {
        name: "Interior detail",
        description: "Vacuum, crevices, plastics, leather and interior glass. Extraction extra.",
        sedan: "$175",
        truck: "$225",
      },
      {
        name: "Exterior detail",
        description: "Hand wash, wheels, tires, iron/clay decontamination and paint sealant.",
        sedan: "$125",
        truck: "$175",
      },
    ],
  },
  {
    title: "Paint Correction & Ceramic Coatings",
    items: [
      {
        name: "One-step paint correction",
        description: "Wash, decontamination, single-stage machine polish and sealant.",
        sedan: "$350",
        truck: "$450",
      },
      {
        name: "Two-step paint correction",
        description: "Wash, decontamination, compound, finishing polish and sealant.",
        sedan: "$600",
        truck: "$800",
      },
      {
        name: "1-year ceramic coating",
        description: "Wash, iron/clay, one-step polish, panel prep and paint coating.",
        sedan: "$500",
        truck: "$650",
      },
      {
        name: "7-year ceramic coating",
        description: "Wash, iron/clay, one-step polish, panel prep and paint coating.",
        sedan: "$950",
        truck: "$1,200",
      },
    ],
  },
  {
    title: "Add-ons",
    items: [
      {
        name: "Carpet & cloth-seat extraction",
        description: "Shampoo and extraction of carpets, mats and cloth seats. With interior detail.",
        sedan: "+$75",
        truck: "+$100",
      },
      {
        name: "Clay bar treatment",
        description: "Add to maintenance wash. Included with exterior and paint packages.",
        sedan: "+$50",
        truck: "+$75",
      },
      {
        name: "Headlight restoration — pair",
        description: "Lens sanding and polishing as needed, finished with UV protection.",
        sedan: "+$125",
        truck: "+$125",
      },
    ],
  },
];

function PriceGroup({ title, items }: { title: string; items: PriceItem[] }) {
  return (
    <section className="mb-10 last:mb-0" aria-label={title}>
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_7rem_7rem] gap-3 bg-primary/15 px-4 py-3 border-l-2 border-primary">
        <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary">{title}</h2>
        <span className="hidden sm:block text-center text-xs font-bold uppercase tracking-wider text-white/65">Sedans</span>
        <span className="hidden sm:block text-center text-xs font-bold uppercase tracking-wider text-white/65">Trucks</span>
      </div>
      <div className="divide-y divide-white/10">
        {items.map((item) => (
          <div
            key={item.name}
            className="grid grid-cols-2 sm:grid-cols-[minmax(0,1fr)_7rem_7rem] gap-x-3 gap-y-4 items-center px-4 py-5"
          >
            <div className="col-span-2 sm:col-span-1 min-w-0">
              <h3 className="font-bold text-white leading-snug">{item.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/55">{item.description}</p>
            </div>
            <div className="flex items-baseline justify-between sm:justify-center gap-2 border-t border-white/10 pt-3 sm:border-0 sm:pt-0">
              <span className="sm:hidden text-[10px] font-bold uppercase tracking-wider text-white/45">Sedan</span>
              <span className="font-display font-bold text-lg sm:text-xl text-white tabular-nums">{item.sedan}</span>
            </div>
            <div className="flex items-baseline justify-between sm:justify-center gap-2 border-t border-white/10 pt-3 sm:border-0 sm:pt-0">
              <span className="sm:hidden text-[10px] font-bold uppercase tracking-wider text-white/45">Truck</span>
              <span className="font-display font-bold text-lg sm:text-xl text-white tabular-nums">{item.truck}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Pricing() {
  return (
    <>
      <SEO
        title="Pricing | 125 Detailing | Corona, CA"
        description="Explore starting prices for mobile auto detailing, paint correction, ceramic coatings and add-ons from 125 Detailing in Southern California."
        url="https://125detailing.com/pricing"
      />

      <div className="min-h-screen bg-background pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mb-12 md:mb-16"
          >
            <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs sm:text-sm font-mono mb-4">
              125 Detailing · Corona &amp; Surrounding Areas
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tight text-white">
              Straightforward <span className="text-primary">Pricing</span>
            </h1>
            <p className="mt-5 text-white/60 text-lg">
              Starting prices for sedans and trucks. Every vehicle is different, so your final quote is confirmed after inspection.
            </p>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#080808] border border-white/10 p-2 sm:p-5 md:p-8"
          >
            {priceGroups.map((group) => (
              <PriceGroup key={group.title} title={group.title} items={group.items} />
            ))}

            <div className="mt-8 bg-primary/10 border border-primary/30 p-5 sm:p-6">
              <p className="text-sm font-bold uppercase tracking-wider text-primary mb-2">
                Two-step upgrade with either coating
              </p>
              <p className="text-white/80">
                Add <strong className="text-white">$250 for a sedan</strong> or{" "}
                <strong className="text-white">$350 for a truck</strong>. This replaces the included one-step polish.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mt-8 text-sm leading-relaxed text-white/50">
            <p>
              Heavy soil, pet hair, severe stains, oversized trucks and travel may cost extra. Final pricing is confirmed after vehicle inspection.
            </p>
            <p>
              Coating life depends on the product, preparation, use and proper maintenance. Correction and stain-removal results vary. Glass, wheel and trim coatings are quoted separately.
            </p>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:9517516962"
              className="inline-flex items-center justify-center gap-3 bg-primary text-white px-7 py-4 font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call for a quote
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 border border-white/20 px-7 py-4 font-bold uppercase tracking-wider text-white hover:border-white hover:bg-white/5 transition-colors"
            >
              Contact us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
