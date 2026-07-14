import { useState } from "react";
import { BookOpen, Sparkles, Paintbrush, Heart, Quote, Wine } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { brandStories } from "../brandData";

export default function Story() {
  const [activeTab, setActiveTab] = useState<string>(brandStories[0]?.id || "mukpodo");

  const tabIcons: Record<string, any> = {
    mukpodo: Wine,
    philosophy: Heart,
    muse: Paintbrush,
    moderation: Sparkles,
    heritage: BookOpen
  };

  return (
    <section id="brand-story" className="py-24 md:py-32 bg-brand-cream border-b border-stone-200 relative overflow-hidden">
      {/* Decorative Korean Traditional Watermark Background */}
      <div className="absolute top-20 right-0 w-96 h-96 opacity-[0.03] select-none pointer-events-none">
        <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full text-brand-ink">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M50 10 L50 90 M10 50 L90 50" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-olive font-medium block mb-3">
            HERITAGE & STORIES
          </span>
          <h2 className="font-serif-kr text-3xl md:text-4xl font-light tracking-wider text-brand-ink mb-6">
            한국의 서사를 빚는 프리미엄 포도주
          </h2>
          <div className="w-16 h-[1px] bg-brand-ink/20 mx-auto mb-6" />
          <p className="font-serif-kr text-xs md:text-sm text-stone-600 font-light leading-relaxed max-w-2xl mx-auto">
            단순히 취하는 한 잔의 술을 넘어, 시간을 건너온 이야기를 전합니다. 
            한국 전통 미학이 지닌 절제와 균형, 여백 속 깊은 미를 사임의 철학에 담았습니다.
          </p>
        </div>

        {/* Interactive Story Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Story Navigation Sidebar - Left (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <span className="font-serif-kr text-xs font-semibold tracking-wider text-stone-400 uppercase mb-2 pl-2">
              이야기 목차
            </span>
            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 gap-3 scrollbar-hide">
              {brandStories.map((story) => {
                const IconComponent = tabIcons[story.id] || BookOpen;
                const isActive = activeTab === story.id;
                return (
                  <button
                    key={story.id}
                    onClick={() => setActiveTab(story.id)}
                    className={`flex-shrink-0 lg:w-full flex items-center gap-4 px-6 py-4 rounded-lg border text-left transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#1D1D1B] text-brand-cream border-[#1D1D1B] shadow-none"
                        : "bg-transparent border-brand-ink/10 hover:bg-brand-sand/30 hover:border-brand-ink/20 text-stone-700"
                    }`}
                  >
                    <div
                      className={`p-2 rounded transition-colors ${
                        isActive ? "bg-brand-cream text-[#1D1D1B]" : "bg-brand-sand/50 text-[#1D1D1B]"
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-serif-kr text-sm font-medium">
                        {story.tabName || story.title}
                      </span>
                      <span className="font-sans text-[9px] tracking-[0.1em] opacity-65 uppercase mt-0.5">
                        {story.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Traditional Signature Quote Banner */}
            <div className="hidden lg:block mt-8 p-6 rounded-2xl bg-brand-seolbaek/60 border border-stone-200 relative">
              <Quote className="w-8 h-8 text-brand-gold/30 absolute top-4 right-4" />
              <p className="font-serif-kr text-xs text-stone-400 leading-relaxed mb-4">
                Brand Message
              </p>
              <p className="font-serif-kr text-sm font-medium text-brand-ink leading-relaxed">
                “사임은 한국의 이야기를 빚습니다. 한 방울의 포도주에 시간과 문화, 그리고 품격을 담아 가장 한국적인 아름다움을 오늘의 감각으로 전합니다.”
              </p>
            </div>
          </div>

          {/* Story View Screen - Right (8 cols) */}
          <div className="lg:col-span-8 bg-white/40 backdrop-blur-sm border border-brand-sand rounded-xl p-6 md:p-10 min-h-[500px]">
            <AnimatePresence mode="wait">
              {brandStories.map(
                (story) =>
                  story.id === activeTab && (
                    <motion.div
                      key={story.id}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.4 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
                    >
                      {/* Story Text */}
                      <div className="space-y-6 order-2 md:order-1">
                        {story.yearText && (
                          <span className="font-serif-en text-4xl font-light text-brand-olive/30 block">
                            {story.yearText}
                          </span>
                        )}
                        <h3 className="font-serif-kr text-2xl font-light tracking-tight text-brand-ink leading-snug">
                          {story.title}
                        </h3>
                        <span className="font-sans text-[10px] tracking-widest text-brand-olive font-medium uppercase block">
                          {story.subtitle}
                        </span>
                        <div className="w-12 h-[1px] bg-brand-ink/15" />
                        <p className="font-serif-kr text-xs md:text-sm text-stone-600 font-light leading-relaxed whitespace-pre-line">
                          {story.description}
                        </p>
                        <div className="pt-2">
                          <span className="inline-block border-l border-brand-olive pl-3 font-serif-kr text-xs font-light text-brand-olive italic">
                            {story.highlightText}
                          </span>
                        </div>
                      </div>

                      {/* Story Picture Frame */}
                      <div className="order-1 md:order-2">
                        <div className="relative group overflow-hidden rounded-lg border border-brand-sand shadow-sm">
                          {/* Top-Right and Bottom-Left Traditional Decorative Corner Brackets */}
                          <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-brand-olive/40 z-10" />
                          <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-brand-olive/40 z-10" />
                          
                          <img
                            src={story.imageUrl}
                            alt={story.title}
                            className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Quote Banner */}
        <div className="block lg:hidden mt-10 p-6 rounded-2xl bg-brand-seolbaek/60 border border-stone-200">
          <p className="font-serif-kr text-xs text-stone-400 leading-relaxed mb-2">
            Brand Message
          </p>
          <p className="font-serif-kr text-sm font-medium text-brand-ink leading-relaxed">
            “사임은 한국의 이야기를 빚습니다. 한 방울의 포도주에 시간과 문화, 그리고 품격을 담아 가장 한국적인 아름다움을 오늘의 감각으로 전합니다.”
          </p>
        </div>
      </div>
    </section>
  );
}
