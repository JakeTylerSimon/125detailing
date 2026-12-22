import { motion } from "framer-motion";
import { Phone, ExternalLink } from "lucide-react";
import { SiInstagram, SiGoogle } from "react-icons/si";
import { SEO } from "@/components/seo";
import cardFrontPath from "@assets/Black_Red_Modern_Corporate_Business_Card_-_1_1780695407410.png";
import cardBackPath from "@assets/Black_Red_Modern_Corporate_Business_Card_-_2_1780695407410.png";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact | 125 Detailing | Call 951-751-6962"
        description="Book your premium mobile detailing appointment today. Auto, aircraft, and marine detailing across Corona, Orange County, Inland Empire, and Los Angeles. Call 951-751-6962."
        url="https://125detailing.com/contact"
      />

      <section className="min-h-screen pt-32 pb-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left — CTAs */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
              }}
            >
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] mb-6">
                Secure <br />
                <span className="text-primary">Your Slot.</span>
              </motion.h1>

              <motion.p variants={fadeIn} className="text-xl text-white/60 mb-12 max-w-lg font-sans">
                We don't use contact forms. Serious detailing requires a direct conversation. Call to discuss your vehicle and schedule a service.
              </motion.p>

              <motion.div variants={fadeIn} className="space-y-6">
                <a
                  href="tel:9517516962"
                  className="flex items-center gap-6 bg-[#0a0a0a] border border-white/10 p-6 hover:border-primary transition-all duration-300 group"
                  data-testid="contact-phone"
                >
                  <div className="w-16 h-16 bg-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-widest text-white/50 mb-1">Direct Line</div>
                    <div className="text-3xl md:text-4xl font-black tracking-wider text-white">951-751-6962</div>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/125detailing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 bg-[#0a0a0a] border border-white/10 p-6 hover:border-primary transition-all duration-300 group"
                  data-testid="contact-instagram"
                >
                  <div className="w-16 h-16 bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <SiInstagram className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-widest text-white/50 mb-1">Follow The Work</div>
                    <div className="text-2xl md:text-3xl font-black tracking-wider text-white">@125detailing</div>
                  </div>
                </a>

                <a
                  href="https://g.page/r/CUYuerkGQXk8EAE/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-6 bg-[#0a0a0a] border border-white/10 p-6 hover:border-primary transition-all duration-300 group"
                  data-testid="contact-google-review"
                >
                  <div className="w-16 h-16 bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <SiGoogle className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold uppercase tracking-widest text-white/50 mb-1">Leave a Review</div>
                    <div className="text-2xl md:text-3xl font-black tracking-wider text-white flex items-center gap-2">
                      Google
                      <ExternalLink className="w-5 h-5 text-white/30" />
                    </div>
                  </div>
                </a>
              </motion.div>
            </motion.div>

            {/* Right — Business Cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="space-y-4 pt-4 lg:pt-20"
            >
              <img
                src={cardFrontPath}
                alt="125 Detailing business card front — Josh Simon, Professional Mobile Detailing, OC/IE/LA, 951.751.6962"
                className="w-full h-auto shadow-[0_20px_60px_rgba(0,0,0,0.7)] hover:scale-[1.02] transition-transform duration-500"
                loading="eager"
                width={1080}
                height={600}
              />
              <img
                src={cardBackPath}
                alt="125 Detailing business card back — Auto Aircraft Marine, Ceramic Coating, Paint Correction, Interior Extraction"
                className="w-full h-auto shadow-[0_20px_60px_rgba(0,0,0,0.7)] hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
                width={1080}
                height={600}
              />
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
