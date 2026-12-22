import { motion } from "framer-motion";
import { Phone, CheckCircle2, Shield, MapPin, Droplets, Sparkles, ExternalLink, Star } from "lucide-react";
import { Link } from "wouter";
import { useEffect } from "react";
import { SEO } from "@/components/seo";
import { SiInstagram, SiGoogle } from "react-icons/si";
import truckPath from "@assets/125-detailing-bg_1784764698594.png";
import detailPath from "@assets/125outsidedetail_1780693372234.png";
import gtrPath from "@assets/IMG_7526_1780695409737.jpeg";
import chevyPath from "@assets/IMG_7524_1780695407411.jpeg";
import aircraftPath from "@assets/IMG_7525_1780695407411.jpeg";

const SNAPWIDGET_ID = "";     // Paste your SnapWidget ID here to activate the live feed
const ELFSIGHT_WIDGET_ID = ""; // Get from elfsight.com — connects your Google Business Profile for live reviews
// Replace with your direct review link from Google Business Profile → "Get more reviews" → copy link:
const GOOGLE_REVIEW_LINK = "https://g.page/r/CUYuerkGQXk8EAE/review";

// Add your actual Google reviews here (or set ELFSIGHT_WIDGET_ID above for live auto-updating reviews):
const reviews: { name: string; date: string; text: string }[] = [
  // { name: "John D.", date: "May 2025", text: "Josh did an incredible job on my GT-R. Paint correction was flawless — looked better than the day I bought it." },
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  useEffect(() => {
    if (!ELFSIGHT_WIDGET_ID) return;
    const id = "elfsight-platform-script";
    if (document.getElementById(id)) return;
    const s = document.createElement("script");
    s.id = id;
    s.src = "https://static.elfsight.com/platform/platform.js";
    s.defer = true;
    document.head.appendChild(s);
  }, []);

  return (
    <>
      <SEO 
        title="125 Detailing | Premium Mobile Car Detailing | Corona, CA"
        description="Premium mobile car detailing services across Orange County, Inland Empire, and Los Angeles. We bring perfection to your driveway. Call 951-751-6962."
        url="https://125detailing.com/"
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-background">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDAuNWg0ME0wLjUgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9zdmc+')] pointer-events-none opacity-40 z-0" />

        <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-8 items-center min-h-[80vh] py-12 lg:py-0">

            {/* Left: Content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-primary block" />
                <span className="uppercase tracking-[0.2em] text-primary font-bold text-sm font-mono">Mobile Auto Spa</span>
              </motion.div>

              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-7xl xl:text-8xl font-black uppercase leading-[0.9] mb-6 text-white">
                Precision. <br />
                Perfection. <br />
                Anywhere.
              </motion.h1>

              <motion.p variants={fadeIn} className="text-lg md:text-xl text-white/70 max-w-lg mb-10 font-sans leading-relaxed">
                Top-tier automotive detailing delivered directly to you across Orange County, Inland Empire, and Los Angeles.
              </motion.p>

              <motion.div variants={fadeIn} className="flex flex-wrap gap-4">
                <a
                  href="tel:9517516962"
                  className="bg-primary text-white px-8 py-4 font-display font-bold uppercase tracking-wider flex items-center gap-3 hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(0,106,255,0.3)]"
                  data-testid="button-hero-call"
                >
                  <Phone className="w-5 h-5" />
                  Book Your Detail
                </a>
                <Link
                  href="/pricing"
                  className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 font-display font-bold uppercase tracking-wider hover:bg-white/20 transition-all duration-300"
                  data-testid="link-hero-pricing"
                >
                  View Pricing
                </Link>
                <Link
                  href="/about"
                  className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 font-display font-bold uppercase tracking-wider hover:bg-white/20 transition-all duration-300"
                  data-testid="link-hero-about"
                >
                  Our Standard
                </Link>
              </motion.div>
            </motion.div>

            {/* Right: Image */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <img
                src={truckPath}
                alt="125 Detailing mobile detailing truck"
                className="w-full h-auto object-contain"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-background relative border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 border border-primary/40 px-3 py-1 mb-4">
                <span className="text-primary font-bold uppercase tracking-[0.2em] text-xs font-mono">Auto · Aircraft · Marine</span>
              </motion.div>
              <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
                The <span className="text-primary">Arsenal</span>
              </motion.h2>
              <motion.p variants={fadeIn} className="text-white/60">
                Professional-grade detailing processes across every surface — paint, gelcoat, and aircraft composites.
              </motion.p>
            </motion.div>
            <motion.a 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              href="tel:9517516962"
              className="text-primary font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:text-white transition-colors"
            >
              Request Quote <span className="text-xl leading-none">&rarr;</span>
            </motion.a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Paint Correction",
                icon: <Sparkles className="w-10 h-10 text-primary mb-6" />,
                desc: "Multi-stage machine polishing removes swirls, scratches, and oxidation — restoring your paint to a mirror-like factory finish."
              },
              {
                title: "Ceramic Coating",
                icon: <Shield className="w-10 h-10 text-primary mb-6" />,
                desc: "Professional-grade nano-ceramic bonds to your surface providing long-term gloss, hydrophobic protection, and UV resistance."
              },
              {
                title: "Interior Extraction",
                icon: <Droplets className="w-10 h-10 text-primary mb-6" />,
                desc: "Deep steam extraction, odor elimination, leather conditioning, and full surface decontamination from dash to cargo area."
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-[#0a0a0a] border border-white/5 p-8 hover:border-primary/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  {service.icon}
                  <h3 className="text-2xl font-bold uppercase tracking-wide mb-4 font-display">{service.title}</h3>
                  <p className="text-white/60 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Image / Why Us */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative aspect-[4/5] lg:aspect-square w-full"
            >
              <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4" />
              <img 
                src={detailPath} 
                alt="Detailer working on car" 
                className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125"
              />
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-primary" />
                <span className="uppercase tracking-widest text-white/50 text-sm font-bold">The Standard</span>
              </motion.div>
              
              <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-8">
                Not Just A Wash.<br />
                <span className="text-white/40">A Resurrection.</span>
              </motion.h2>

              <div className="space-y-6">
                {[
                  "Mobile fleet equipped with deionized water and independent power",
                  "Premium, ph-balanced chemicals safe for high-end paint systems",
                  "Meticulous attention to microscopic details",
                  "Fully insured and highly trained specialists"
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeIn} className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <p className="text-lg text-white/80">{item}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div variants={fadeIn} className="mt-12">
                <Link 
                  href="/about"
                  className="inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-white font-bold uppercase tracking-widest hover:text-primary transition-colors"
                >
                  More About Us
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-24 bg-[#050505] border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-3xl mx-auto"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-8">
              <MapPin className="w-8 h-8" />
            </motion.div>
            <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6">
              We Come To You
            </motion.h2>
            <motion.p variants={fadeIn} className="text-xl text-white/60 mb-12">
              Based in Corona, CA. Deploying our mobile detailing units across Southern California's major hubs.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-4 md:gap-8 font-display font-bold text-xl md:text-2xl uppercase tracking-widest text-white/40">
              <span className="hover:text-white transition-colors cursor-default">Orange County</span>
              <span className="hidden md:inline text-primary">&bull;</span>
              <span className="hover:text-white transition-colors cursor-default">Inland Empire</span>
              <span className="hidden md:inline text-primary">&bull;</span>
              <span className="hover:text-white transition-colors cursor-default">Los Angeles</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-24 bg-background border-t border-white/5">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-3 mb-4">
              <SiGoogle className="w-5 h-5 text-primary" />
              <span className="uppercase tracking-[0.2em] text-primary font-bold text-sm font-mono">Google Reviews</span>
            </motion.div>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
              What Clients Say
            </motion.h2>
            <motion.div variants={fadeIn} className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-7 h-7 fill-yellow-400 text-yellow-400" />
              ))}
            </motion.div>
            <motion.p variants={fadeIn} className="text-white/50 max-w-lg mx-auto">
              Trusted by car, aircraft, and marine owners across Southern California.
            </motion.p>
          </motion.div>

          {ELFSIGHT_WIDGET_ID ? (
            <div className={`elfsight-app-${ELFSIGHT_WIDGET_ID}`} data-elfsight-app-lazy />
          ) : reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              {reviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-[#0a0a0a] border border-white/5 p-6 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <SiGoogle className="w-4 h-4 text-white/30" />
                  </div>
                  <p className="text-white/70 leading-relaxed mb-4 text-sm italic">"{review.text}"</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="font-bold text-white text-sm">{review.name}</span>
                    <span className="text-white/30 text-xs font-mono">{review.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : null}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          >
            <a
              href={GOOGLE_REVIEW_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.08)]"
              data-testid="link-google-review"
            >
              <SiGoogle className="w-4 h-4" />
              Leave Us a Google Review
              <ExternalLink className="w-3.5 h-3.5 opacity-60" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Instagram / Our Work Section */}
      <section className="py-24 bg-[#080808] border-t border-white/5 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
            }}
            className="text-center mb-12"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-3 mb-4">
              <SiInstagram className="w-5 h-5 text-primary" />
              <span className="uppercase tracking-[0.2em] text-primary font-bold text-sm font-mono">Follow Our Work</span>
            </motion.div>
            <motion.h2 variants={fadeIn} className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">
              See The Results
            </motion.h2>
            <motion.p variants={fadeIn} className="text-white/50 max-w-lg mx-auto">
              Every detail, every panel, every finish — follow along on Instagram for before &amp; afters, process shots, and the latest work coming out of our rig.
            </motion.p>
          </motion.div>

          {SNAPWIDGET_ID ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
              <iframe
                src={`https://snapwidget.com/embed/${SNAPWIDGET_ID}`}
                title="125 Detailing Instagram Feed"
                allowTransparency={true}
                frameBorder="0"
                scrolling="no"
                className="w-full border-none overflow-hidden"
                style={{ minHeight: "480px" }}
                loading="lazy"
                data-testid="iframe-instagram-feed"
              />
            </motion.div>
          ) : (
            /* Real client work gallery — swaps to live SnapWidget feed once SNAPWIDGET_ID is set */
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
                {[
                  { src: gtrPath,      alt: "Nissan GT-R paint correction and ceramic coat — 125 Detailing",  label: "Paint Correction",  sub: "Nissan GT-R"        },
                  { src: chevyPath,    alt: "1957 Chevy Bel Air full auto spa — 125 Detailing",               label: "Full Auto Spa",     sub: "1957 Chevy Bel Air" },
                  { src: aircraftPath, alt: "Cirrus SR aircraft exterior detail — 125 Detailing",              label: "Aircraft Detail",   sub: "Cirrus SR Series"   },
                ].map((tile, i) => (
                  <motion.a
                    key={i}
                    href="https://www.instagram.com/125detailing/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${tile.sub} — ${tile.label} — view on Instagram`}
                    data-testid={`link-ig-tile-${i}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className="relative aspect-[4/3] overflow-hidden group cursor-pointer block"
                  >
                    <img
                      src={tile.src}
                      alt={tile.alt}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-primary font-mono mb-1">{tile.label}</p>
                      <p className="text-lg font-black uppercase tracking-wide text-white">{tile.sub}</p>
                    </div>
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <SiInstagram className="w-5 h-5 text-white drop-shadow-lg" />
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="text-center">
                <a
                  href="https://www.instagram.com/125detailing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 text-white/70 px-6 py-3 font-bold uppercase tracking-widest text-sm hover:border-primary hover:text-white transition-all duration-300"
                  data-testid="link-instagram-feed-cta"
                >
                  <SiInstagram className="w-4 h-4" />
                  See More on @125detailing
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDAuNWg0ME0wLjUgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMjUpIi8+PC9zdmc+')] pointer-events-none z-0"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-8"
          >
            Ready for perfection?
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a 
              href="tel:9517516962"
              className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 font-display font-bold uppercase tracking-widest text-lg hover:bg-white hover:text-black transition-all duration-300"
            >
              <Phone className="w-6 h-6" />
              Call 951-751-6962
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}