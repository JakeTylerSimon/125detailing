import { Link, useLocation } from "wouter";
import { Phone } from "lucide-react";
import { SiInstagram, SiGoogle } from "react-icons/si";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoPath from "@assets/125detailinglogo_1780693354413.png";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-white">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-primary text-white p-2">
        Skip to main content
      </a>

      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10 py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="relative z-10" data-testid="link-home">
              <img 
                src={logoPath} 
                alt="125 Detailing Logo" 
                className="h-10 md:h-12 w-auto object-contain brightness-0 invert" 
              />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-white pb-1 border-b-2 ${
                    location === link.href ? "text-white border-white" : "text-white/70 border-transparent hover:border-white/30"
                  }`}
                  data-testid={`link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
              <a 
                href="tel:9517516962" 
                className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 font-bold uppercase tracking-wider text-sm transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,106,255,0.4)]"
                data-testid="button-call-nav"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </nav>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden relative z-10 p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              data-testid="button-mobile-menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-white transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`w-full h-0.5 bg-white transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
                <span className={`w-full h-0.5 bg-white transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 md:hidden"
            >
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-xl font-display font-medium uppercase tracking-wider border-l-2 pl-4 ${
                      location === link.href ? "text-white border-white" : "text-white/70 border-transparent"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-4 border-t border-white/10 flex flex-col gap-4">
                  <a 
                    href="tel:9517516962" 
                    className="flex items-center justify-center gap-2 bg-primary text-white p-4 font-bold uppercase tracking-wider w-full"
                  >
                    <Phone className="w-5 h-5" />
                    951-751-6962
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <img 
                src={logoPath} 
                alt="125 Detailing Logo" 
                className="h-12 w-auto object-contain brightness-0 invert mb-6" 
              />
              <p className="text-white/60 max-w-sm font-sans mb-6">
                Premium mobile car detailing serving Orange County, Inland Empire, and Los Angeles. We bring perfection to your driveway.
              </p>
              <div className="flex items-center gap-3">
                <a 
                  href="https://www.instagram.com/125detailing/"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors"
                  aria-label="Follow 125 Detailing on Instagram"
                  data-testid="link-instagram-footer"
                >
                  <SiInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://g.page/r/CUYuerkGQXk8EAE/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary transition-colors"
                  aria-label="Leave a Google review for 125 Detailing"
                  data-testid="link-google-footer"
                >
                  <SiGoogle className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider mb-6">Quick Links</h3>
              <ul className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href}
                      className="text-white/60 hover:text-primary transition-colors uppercase text-sm font-medium tracking-wide"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg uppercase tracking-wider mb-6">Contact</h3>
              <ul className="flex flex-col gap-4 text-white/60 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <a href="tel:9517516962" className="hover:text-primary transition-colors">
                    951-751-6962
                  </a>
                </li>
                <li className="pt-2">
                  <strong className="block text-white mb-1 uppercase tracking-wider font-display">Service Areas:</strong>
                  Orange County<br />
                  Inland Empire<br />
                  Los Angeles
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40 uppercase tracking-widest font-mono">
            <p>&copy; {new Date().getFullYear()} 125 Detailing. All rights reserved.</p>
            <p>Corona, CA</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.a
        href="tel:9517516962"
        className="fixed bottom-6 right-6 md:bottom-10 md:right-10 w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,106,255,0.5)] z-50 hover:scale-110 transition-transform active:scale-95"
        aria-label="Call Now"
        data-testid="fab-call"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      >
        <Phone className="w-7 h-7" />
      </motion.a>
    </div>
  );
}