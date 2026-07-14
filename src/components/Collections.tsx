import { useState } from "react";
import { ChevronRight, Award, GlassWater, Eye, Sparkles, Check, DollarSign } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { wines } from "../brandData";
import { WineProduct } from "../types";

export default function Collections() {
  const [selectedWineId, setSelectedWineId] = useState<string>("seolbaek");
  const [isPouring, setIsPouring] = useState<boolean>(false);
  const [glassFilled, setGlassFilled] = useState<boolean>(false);

  const selectedWine = wines.find((w) => w.id === selectedWineId) || wines[0];

  const handleWineChange = (id: string) => {
    setSelectedWineId(id);
    setIsPouring(false);
    setGlassFilled(false);
  };

  const startPouring = () => {
    if (isPouring || glassFilled) return;
    setIsPouring(true);
    setTimeout(() => {
      setIsPouring(false);
      setGlassFilled(true);
    }, 2500); // 2.5s pour animation
  };

  // Custom step indicators for wine stats
  const renderStatMeter = (label: string, value: number) => {
    return (
      <div className="space-y-1.5">
        <div className="flex justify-between text-[10px] uppercase tracking-wider">
          <span className="font-serif-kr text-stone-500">{label}</span>
          <span className="font-sans font-medium text-brand-olive">{value} / 5</span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((step) => {
            const isFilled = step <= value;
            return (
              <div
                key={step}
                className={`h-1 flex-1 transition-all duration-500 ${
                  isFilled
                    ? "bg-brand-olive"
                    : "bg-brand-sand/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="collections" className="py-24 md:py-32 bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-olive font-medium block mb-3">
            SAIM SIGNATURE COLLECTIONS
          </span>
          <h2 className="font-serif-kr text-3xl md:text-4xl font-light tracking-wider text-brand-ink mb-6">
            사임 명작 컬렉션
          </h2>
          <div className="w-16 h-[1px] bg-brand-ink/20 mx-auto mb-6" />
          <p className="font-serif-kr text-xs md:text-sm text-stone-600 font-light leading-relaxed max-w-2xl mx-auto">
            신사임당의 예술 세계와 자연 친화적인 한국적 정서를 담은 삼색(三色) 컬렉션입니다. 
            눈, 번짐, 그리고 붓끝의 흔적을 닮은 프리미엄 포도주를 한 잔의 예술로 만나보십시오.
          </p>
        </div>

        {/* Product Selection Tab Bar */}
        <div className="flex justify-center flex-wrap gap-3 md:gap-4 mb-12 md:mb-16">
          {wines.map((wine) => {
            const isSelected = selectedWineId === wine.id;
            return (
              <button
                key={wine.id}
                onClick={() => handleWineChange(wine.id)}
                className={`px-6 py-2.5 rounded-full border text-[10px] uppercase tracking-widest font-sans transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "bg-[#1D1D1B] text-brand-cream border-[#1D1D1B] font-semibold"
                    : "bg-transparent text-stone-600 border-brand-ink/15 hover:border-[#1D1D1B] hover:bg-brand-sand/30"
                }`}
              >
                {wine.name}
              </button>
            );
          })}
        </div>

        {/* Dynamic Product Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedWineId}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-brand-sand rounded-xl overflow-hidden shadow-none grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Wine Image Showcase Frame (5 cols) */}
            <div className="lg:col-span-5 bg-stone-50/50 p-8 md:p-12 flex flex-col justify-between items-center border-b lg:border-b-0 lg:border-r border-brand-sand relative min-h-[450px]">
              {/* Type Badge */}
              <div className="w-full flex justify-between items-center z-10">
                <span className="font-sans text-[10px] uppercase tracking-widest text-brand-olive font-semibold">
                  {selectedWine.vintage}
                </span>
                <span
                  className={`text-[9px] uppercase font-semibold tracking-widest px-3 py-0.5 rounded border ${selectedWine.accentColor}`}
                >
                  {selectedWine.type} Wine
                </span>
              </div>

              {/* Central Wine Glass Simulation & Bottle Visual */}
              <div className="relative w-full max-w-[280px] h-72 my-6 flex items-center justify-center">
                {/* Traditional Background Pattern */}
                <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none rounded-full" />
                
                {/* Glass and liquid animation or Premium Bottle Photo */}
                {!glassFilled && !isPouring ? (
                  <motion.img
                    initial={{ scale: 0.9, opacity: 0.8 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    src={selectedWine.imageUrl}
                    alt={selectedWine.name}
                    className="h-full object-contain rounded-2xl border border-stone-200/50 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center">
                    {/* Wine Glass Container */}
                    <div className="relative w-28 h-56 border-[3px] border-stone-800 rounded-b-full rounded-t-[10px] flex items-end overflow-hidden">
                      {/* Wine Stem and Base */}
                      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2 h-16 bg-stone-800" />
                      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-16 h-2 bg-stone-800 rounded-full" />

                      {/* Animated Liquid */}
                      {isPouring && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "70%" }}
                          transition={{ duration: 2.3, ease: "easeInOut" }}
                          className={`w-full ${
                            selectedWine.id === "seolbaek"
                              ? "bg-amber-100/70"
                              : selectedWine.id === "danhong"
                              ? "bg-brand-red/90"
                              : "bg-amber-400/80"
                          } relative`}
                        >
                          {/* Rippling foam effect on top */}
                          <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 animate-pulse" />
                        </motion.div>
                      )}

                      {glassFilled && (
                        <div
                          className={`w-full h-[70%] ${
                            selectedWine.id === "seolbaek"
                              ? "bg-amber-100/70"
                              : selectedWine.id === "danhong"
                              ? "bg-brand-red/90"
                              : "bg-amber-400/80"
                          } animate-pulse-slow`}
                        />
                      )}
                    </div>

                    {glassFilled && (
                      <motion.span
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[11px] font-serif-kr font-medium text-brand-darkgold mt-4"
                      >
                        {selectedWine.name} 한 잔이 채워졌습니다.
                      </motion.span>
                    )}
                  </div>
                )}
              </div>

              {/* Pour interactive button */}
              <div className="w-full z-10 flex flex-col items-center gap-2">
                <button
                  onClick={startPouring}
                  disabled={isPouring || glassFilled}
                  className={`w-full py-2.5 rounded-lg border flex items-center justify-center gap-2 text-[11px] uppercase tracking-wider font-sans font-medium cursor-pointer transition-all duration-300 ${
                    glassFilled
                      ? "bg-stone-100 border-stone-200 text-stone-400 cursor-not-allowed"
                      : "bg-transparent hover:bg-brand-sand/20 border-brand-ink/20 hover:border-brand-ink text-brand-ink shadow-none"
                  }`}
                >
                  <GlassWater className={`w-4 h-4 ${isPouring ? "animate-bounce text-brand-olive" : "text-[#1D1D1B]"}`} />
                  <span>
                    {isPouring
                      ? "Pouring..."
                      : glassFilled
                      ? "Glass Filled"
                      : "Virtual Pour"}
                  </span>
                </button>
                {glassFilled && (
                  <button
                    onClick={() => {
                      setGlassFilled(false);
                      setIsPouring(false);
                    }}
                    className="text-[10px] uppercase tracking-wider font-sans font-medium text-brand-olive hover:underline cursor-pointer flex items-center gap-1"
                  >
                    Reset & View Bottle
                  </button>
                )}
              </div>
            </div>

            {/* Product Details Content Pane (7 cols) */}
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-8">
              {/* Product Heading */}
              <div>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-brand-olive font-medium block mb-1">
                  {selectedWine.englishName}
                </span>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-brand-sand pb-4">
                  <h3 className="font-serif-kr text-2xl md:text-3xl font-light text-brand-ink">
                    {selectedWine.name}
                  </h3>
                  <div className="flex items-center gap-2 font-serif-kr">
                    <span className="text-stone-400 text-xs font-light">Price</span>
                    <span className="text-[#1D1D1B] text-base font-medium">{selectedWine.price}</span>
                  </div>
                </div>

                <p className="font-serif-kr text-xs md:text-sm text-brand-olive font-medium italic tracking-wider mt-4">
                  “{selectedWine.tagline}”
                </p>

                <p className="font-serif-kr text-xs md:text-sm text-stone-600 font-light leading-relaxed mt-3">
                  {selectedWine.description}
                </p>
              </div>

              {/* Spec Bento Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-stone-50/40 p-6 rounded-lg border border-brand-sand">
                {/* Stats */}
                <div className="space-y-4">
                  <h4 className="font-serif-kr text-xs font-medium text-stone-700 border-b border-brand-sand pb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-brand-olive" />
                    <span>맛의 설계 (Tasting Spec)</span>
                  </h4>
                  <div className="space-y-3">
                    {renderStatMeter("당도 (Sweetness)", selectedWine.sweetness)}
                    {renderStatMeter("산도 (Acidity)", selectedWine.acidity)}
                    {renderStatMeter("탄닌 (Tannin)", selectedWine.tannin)}
                    {renderStatMeter("바디 (Body)", selectedWine.body)}
                  </div>
                </div>

                {/* Spec List */}
                <div className="space-y-4">
                  <h4 className="font-serif-kr text-xs font-medium text-stone-700 border-b border-brand-sand pb-1.5 flex items-center gap-1.5">
                    <Award className="w-3 h-3 text-brand-olive" />
                    <span>제품 상세 (Details)</span>
                  </h4>
                  <ul className="space-y-2 text-xs font-serif-kr font-light text-stone-600">
                    <li className="flex justify-between">
                      <span className="text-stone-400">알코올 함량</span>
                      <span className="font-medium text-stone-800">{selectedWine.alcohol}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-stone-400">용량</span>
                      <span className="font-medium text-stone-800">{selectedWine.volume}</span>
                    </li>
                    <li className="flex justify-between">
                      <span className="text-stone-400">주종</span>
                      <span className="font-medium text-stone-800">{selectedWine.type} 와인</span>
                    </li>
                    <li className="flex flex-col gap-1 mt-3">
                      <span className="text-stone-500 font-medium">푸드 페어링 추천</span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {selectedWine.pairing.map((food, i) => (
                          <span
                            key={i}
                            className="bg-white border border-brand-sand px-2 py-1 rounded text-[10px] text-stone-700 font-light"
                          >
                            {food}
                          </span>
                        ))}
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Bottom Aromas & History Story */}
              <div className="space-y-4">
                {/* Aromas */}
                <div className="flex flex-col gap-2">
                  <span className="font-serif-kr text-xs font-medium text-stone-700">대표 아로마 (Aroma Nodes)</span>
                  <div className="flex flex-wrap gap-2">
                    {selectedWine.aroma.map((scent, i) => (
                      <span
                        key={i}
                        className="bg-brand-sand/30 px-3 py-1.5 rounded text-xs font-light text-stone-700 border border-brand-sand/60 hover:border-brand-olive transition-colors duration-300"
                      >
                        {scent}
                      </span>
                    ))}
                  </div>
                </div>

                {/* History box */}
                <div className="border-l border-brand-olive bg-stone-50/20 p-4 rounded-r">
                  <span className="font-serif-kr text-xs font-medium text-brand-olive block mb-1">
                    사임에 깃든 서사 (Saim's Narrative)
                  </span>
                  <p className="font-serif-kr text-xs text-stone-500 font-light leading-relaxed">
                    {selectedWine.story}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
