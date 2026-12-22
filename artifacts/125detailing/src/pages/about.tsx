import { motion } from "framer-motion";
import { SEO } from "@/components/seo";
import { CheckCircle2 } from "lucide-react";
import detailPath from "@assets/125outsidedetail_1780693372234.png";
import truckPath from "@assets/125detailingtruck_1780693370572.png";
import cardFrontPath from "@assets/Black_Red_Modern_Corporate_Business_Card_-_1_1780695407410.png";
import gtrPath from "@assets/IMG_7526_1780695409737.jpeg";
import chevyPath from "@assets/IMG_7524_1780695407411.jpeg";
import aircraftPath from "@assets/IMG_7525_1780695407411.jpeg";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const workPhotos = [
  { src: gtrPath,      alt: "Nissan GT-R ceramic coating — 125 Detailing",            label: "Nissan GT-R",      service: "Paint Correction + Ceramic" },
  { src: chevyPath,    alt: "1957 Chevy Bel Air full detail — 125 Detailing",          label: "1957 Chevy Bel Air", service: "Full Auto Spa"              },
  { src: aircraftPath, alt: "Cirrus aircraft exterior detailing — 125 Detailing",      label: "Cirrus SR Series", service: "Aircraft Detail"             },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us | 125 Detailing | Auto · Aircraft · Marine"
        description="Meet Josh Simon and the 125 Detailing team. Premium mobile detailing for autos, aircraft, and marine vessels across Orange County, Inland Empire, and Los Angeles."
        url="https://125detailing.com/about"
      />

      {/* Hero */}
      <section className="pt-32 pb-24 border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="max-w-4xl"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] mb-8">
              The <span className="text-primary">Standard</span> <br />
              <span className="text-white/40">Never Drops.</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl md:text-2xl text-white/60 font-sans leading-relaxed max-w-3xl">
              125 Detailing was built for serious owners. We are methodical specialists who treat every vehicle — car, plane, or boat — like it belongs in a showroom.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* The Work */}
      <section className="py-24 bg-[#050505]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-12"
          >
            <motion.p variants={fadeIn} className="text-primary font-bold uppercase tracking-[0.2em] text-sm font-mono mb-3">Real Client Work</motion.p>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-black uppercase tracking-tight">
              The Work <span className="text-white/30">Speaks.</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {workPhotos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative aspect-[4/3] overflow-hidden group"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary font-mono mb-1">{photo.service}</p>
                  <p className="text-lg font-black uppercase tracking-wide text-white">{photo.label}</p>
                </div>
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Precision */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img
                src={detailPath}
                alt="125 Detailing precision work on Nissan GT-R"
                className="w-full h-auto aspect-square object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
                width={800}
                height={800}
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeIn}>
                <h2 className="text-3xl font-bold uppercase tracking-wide mb-4 font-display">Obsessive Precision</h2>
                <p className="text-white/60 leading-relaxed text-lg">
                  Detailing is a science. From the pH levels of our foam cannons to the GSM rating of our microfiber towels, every tool and chemical is selected for maximum efficacy and safety across automotive, aircraft, and marine surfaces.
                </p>
              </motion.div>

              <motion.div variants={fadeIn}>
                <h2 className="text-3xl font-bold uppercase tracking-wide mb-4 font-display">Fully Self-Sufficient</h2>
                <p className="text-white/60 leading-relaxed text-lg">
                  Our mobile rigs carry their own spot-free deionized water and independent power generation. We don't rely on your utilities — we arrive ready to execute, whether you're at the office, hangar, or marina.
                </p>
              </motion.div>

              <motion.div variants={fadeIn} className="space-y-4">
                {[
                  "Insured and trained specialists",
                  "pH-balanced chemicals safe for high-end finishes",
                  "Deionized water — zero water spots guaranteed",
                  "Automotive · Aircraft · Marine certified"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-white/70">{item}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet Josh Simon */}
      <section className="py-24 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="order-2 lg:order-1"
            >
              <motion.p variants={fadeIn} className="text-primary font-bold uppercase tracking-[0.2em] text-sm font-mono mb-4">The Owner</motion.p>
              <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6">
                Josh Simon
              </motion.h2>
              <motion.p variants={fadeIn} className="text-white/60 leading-relaxed text-lg mb-6">
                Owner and operator of 125 Detailing. Josh brings a hands-on, owner-present standard to every job — no franchise, no shortcuts, no strangers at your door. When you book 125 Detailing, you get Josh.
              </motion.p>
              <motion.p variants={fadeIn} className="text-white/60 leading-relaxed text-lg mb-8">
                Serving Southern California across the Inland Empire, Orange County, and Los Angeles — and now expanding into aircraft and marine detailing for clients who demand the same standard across every asset they own.
              </motion.p>
              <motion.a
                variants={fadeIn}
                href="tel:9517516962"
                className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300"
                data-testid="button-about-call"
              >
                Book With Josh
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="order-1 lg:order-2"
            >
              <img
                src={cardFrontPath}
                alt="125 Detailing business card — Josh Simon, Professional Mobile Detailing, 951.751.6962"
                className="w-full h-auto shadow-[0_20px_60px_rgba(0,0,0,0.6)] hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
                width={1080}
                height={600}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={truckPath}
            alt="125 Detailing Mobile Unit"
            className="w-full h-full object-cover filter brightness-[0.2]"
          />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8">
              Trust Your Asset<br />With Specialists.
            </motion.h2>
            <motion.div variants={fadeIn}>
              <a
                href="tel:9517516962"
                className="inline-block bg-primary text-white px-10 py-5 font-display font-bold uppercase tracking-widest text-lg hover:bg-white hover:text-black transition-all duration-300"
                data-testid="button-about-schedule"
              >
                Schedule Service
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
