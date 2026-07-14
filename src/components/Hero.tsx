import { ArrowDown, Award, Sparkles, Sliders } from "lucide-react";
import { motion } from "motion/react";
import SaimLogo from "./SaimLogo";

interface HeroProps {
  onStartQuiz: () => void;
}

export default function Hero({ onStartQuiz }: HeroProps) {
  const handleScrollDown = () => {
    const nextSection = document.getElementById("brand-story");
    if (nextSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = nextSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-brand-cream pt-24 pb-16">
      {/* Decorative Traditional Lines or Accents */}
      <div className="absolute top-36 left-6 md:left-12 z-20 hidden sm:flex flex-col items-center gap-3 text-brand-olive/60">
        <div className="w-[1px] h-16 bg-brand-olive/30" />
        <span className="font-serif-en text-[9px] tracking-[0.3em] uppercase [writing-mode:vertical-lr] select-none">
          Elegance & Tradition
        </span>
      </div>
      <div className="absolute top-36 right-6 md:right-12 z-20 hidden sm:flex flex-col items-center gap-3 text-brand-olive/60">
        <span className="font-serif-en text-[9px] tracking-[0.3em] uppercase [writing-mode:vertical-lr] select-none">
          Est. 2026 Korea
        </span>
        <div className="w-[1px] h-16 bg-brand-olive/30" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Elegant Editorial Typography */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-8">
          {/* Brand Signature Logo Block */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-5"
          >
            <SaimLogo className="w-16 h-32 md:w-20 md:h-40 text-brand-ink" />
            <div className="h-16 w-[1.5px] bg-brand-sand/80" />
            <div className="space-y-1">
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] text-brand-olive font-semibold block">
                Official Signature
              </span>
              <span className="font-serif-kr text-[11px] text-stone-500 font-light block leading-relaxed">
                조선 명가 사임의 낙인<br />
                전통 맛의 깊이와 절제미
              </span>
            </div>
          </motion.div>

          {/* Subtitle badge with subtle olive border */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex items-center gap-2 border border-brand-olive/20 px-4 py-1.5 rounded-full bg-brand-olive/5"
          >
            <Award className="w-3.5 h-3.5 text-brand-olive" />
            <span className="font-serif-kr text-[11px] font-medium tracking-[0.15em] text-brand-olive">
              조선 명가 예술의 현대적 재해석
            </span>
          </motion.div>

          {/* Title: Sophisticated Calligraphy Pairings */}
          <div className="space-y-3">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="font-serif-en text-6xl md:text-8xl font-light tracking-[0.1em] text-brand-ink leading-none"
            >
              SAIM
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="font-serif-kr text-3xl md:text-5xl font-extralight text-brand-olive tracking-widest pl-1"
            >
              사임 <span className="font-serif-en italic font-normal text-brand-ink">showcase</span>
            </motion.p>
          </div>

          {/* Key Copy */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="space-y-4 max-w-xl"
          >
            <h2 className="font-serif-kr text-xl md:text-2xl font-normal text-brand-ink tracking-wide leading-relaxed">
              한 방울의 포도주에 담긴 <span className="font-serif-kr font-medium text-brand-red italic">품격(Dignity)</span>
            </h2>
            <p className="font-serif-kr text-xs md:text-sm text-stone-600 font-light tracking-wide leading-relaxed">
              사임은 조선을 대표하는 예술가이자 교육자였던 신사임당의 소박함 속 깃든 기품과 생명에 대한 애정을 이어받아, 한국적인 미학과 서사를 현대적인 프리미엄 포도주로 빚어냅니다.
            </p>
          </motion.div>

          {/* CTA Outline Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 pt-4 w-full sm:w-auto"
          >
            <button
              onClick={handleScrollDown}
              className="w-full sm:w-48 bg-brand-ink text-brand-cream hover:bg-brand-olive transition-colors duration-300 font-sans text-[10px] uppercase tracking-[0.2em] font-medium py-3 px-6 rounded-full cursor-pointer text-center"
            >
              Explore Story
            </button>
            <button
              onClick={onStartQuiz}
              className="w-full sm:w-48 bg-transparent text-brand-ink border border-brand-ink/20 hover:border-brand-ink hover:bg-brand-ink/5 transition-colors duration-300 font-sans text-[10px] uppercase tracking-[0.2em] font-medium py-3 px-6 rounded-full cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-olive" />
              <span>Match Your Taste</span>
            </button>
          </motion.div>
        </div>

        {/* Right Side: Elegant Editorial Curved Gallery Mask */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.2 }}
            className="relative w-full max-w-sm aspect-[3/4] rounded-t-full overflow-hidden border border-brand-sand shadow-xl bg-brand-sand/30"
          >
            <img
              src="/assets/hero_gallery.svg"
              alt="Saim Wine Premium Atmosphere"
              className="w-full h-full object-cover grayscale-[15%] contrast-[105%] hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Soft tint gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-cream/40 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Decorative floating detail */}
          <div className="absolute -bottom-6 -left-6 bg-brand-cream border border-brand-sand/80 px-4 py-3 shadow-md hidden md:block">
            <span className="block font-serif-en text-[11px] font-bold text-brand-olive tracking-wider">EST. 2026</span>
            <span className="block font-serif-kr text-[10px] text-stone-500 font-light mt-0.5">신사임당의 절제미</span>
          </div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.2, duration: 1 }}
        onClick={handleScrollDown}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer text-brand-olive hover:text-brand-ink transition-colors"
      >
        <span className="font-serif-en text-[8px] tracking-[0.25em] uppercase opacity-70">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
