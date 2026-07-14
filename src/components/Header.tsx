import { useState, useEffect } from "react";
import { Menu, X, Wine, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import SaimLogo from "./SaimLogo";

interface HeaderProps {
  onOpenTastingRoom: () => void;
}

export default function Header({ onOpenTastingRoom }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const menuItems = [
    { id: "brand-story", label: "사임 이야기", eng: "Brand Story" },
    { id: "collections", label: "컬렉션", eng: "Collections" },
    { id: "philosophy", label: "절제와 여백", eng: "Philosophy" },
    { id: "tasting-quiz", label: "사임 찾기", eng: "Taste Matcher" }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-brand-cream/80 backdrop-blur-md border-b border-stone-200/50 shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3 group text-left cursor-pointer"
        >
          <SaimLogo className="w-6 h-12 text-brand-ink group-hover:text-brand-olive transition-colors duration-300" />
          <div className="flex items-baseline font-serif-en">
            <span className="font-light text-xl md:text-2xl tracking-[0.2em] text-brand-ink transition-colors duration-300 group-hover:text-brand-olive">
              SAIM
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-12 font-sans text-[10px] uppercase tracking-[0.2em] font-medium">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group text-left cursor-pointer flex flex-col items-center"
            >
              <span className="font-sans text-[11px] text-stone-700 font-medium group-hover:text-brand-gold transition-colors duration-300">
                {item.eng}
              </span>
              <span className="font-serif-kr text-[9px] text-stone-400 opacity-80 group-hover:text-brand-gold transition-colors duration-300 mt-0.5">
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {/* Call to Action & Mobile Menu Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenTastingRoom}
            className="hidden sm:flex items-center gap-2 bg-[#1D1D1B] text-brand-cream px-5 py-2 rounded-full border border-brand-ink/10 hover:bg-[#5A5A40] transition-colors duration-300 font-sans text-[10px] uppercase tracking-widest font-medium cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-brand-cream/80 animate-spin-slow" />
            <span>Virtual Tasting Room</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-brand-ink hover:text-brand-darkgold transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-brand-cream border-b border-stone-200 shadow-xl z-40 md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-5">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="flex justify-between items-center py-2 border-b border-stone-100 text-left"
                >
                  <span className="font-serif-kr text-base text-stone-800 font-medium">
                    {item.label}
                  </span>
                  <span className="font-serif-en text-xs text-brand-gold uppercase tracking-wider">
                    {item.eng}
                  </span>
                </button>
              ))}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenTastingRoom();
                }}
                className="w-full flex items-center justify-center gap-2 bg-brand-charcoal text-brand-cream py-3 rounded-xl border border-brand-gold/30"
              >
                <Compass className="w-4 h-4 text-brand-gold" />
                <span className="font-serif-kr text-xs">가상 음소 체험방 입장</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
