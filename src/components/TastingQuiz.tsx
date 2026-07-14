import { useState } from "react";
import { Sparkles, ArrowRight, RotateCcw, Share2, Award, Heart, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { quizQuestions, wines } from "../brandData";
import { WineProduct } from "../types";

export default function TastingQuiz() {
  const [currentStep, setCurrentStep] = useState<number>(0); // 0 = start, 1..3 = questions, 4 = result
  const [scores, setScores] = useState({ white: 0, red: 0, amber: 0 });
  const [recommendedWine, setRecommendedWine] = useState<WineProduct | null>(null);

  const startQuiz = () => {
    setScores({ white: 0, red: 0, amber: 0 });
    setCurrentStep(1);
    setRecommendedWine(null);
  };

  const handleAnswerSelect = (score: { white: number; red: number; amber: number }) => {
    const nextScores = {
      white: scores.white + score.white,
      red: scores.red + score.red,
      amber: scores.amber + score.amber
    };
    setScores(nextScores);

    if (currentStep < quizQuestions.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate final results
      let maxType: "White" | "Red" | "Amber" = "Red";
      let highestScore = nextScores.red;

      if (nextScores.white > highestScore) {
        maxType = "White";
        highestScore = nextScores.white;
      }
      if (nextScores.amber > highestScore) {
        maxType = "Amber";
      }

      // Match with product
      const matched = wines.find((w) => w.type === maxType) || wines[1];
      setRecommendedWine(matched);
      setCurrentStep(quizQuestions.length + 1); // Move to results step
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setScores({ white: 0, red: 0, amber: 0 });
    setRecommendedWine(null);
  };

  const scrollToCollections = () => {
    const element = document.getElementById("collections");
    if (element) {
      const offset = 80;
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

  return (
    <section id="tasting-quiz" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
      {/* Decorative Golden Ambient Circles */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-brand-darkgold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-olive font-medium block mb-3">
            TASTE FINDER QUIZ
          </span>
          <h2 className="font-serif-kr text-3xl font-light tracking-wider text-brand-ink">
            나의 사임 찾기 (취향 진단)
          </h2>
          <div className="w-16 h-[1px] bg-brand-ink/20 mx-auto mt-4" />
        </div>

        {/* Quiz Panel Wrapper */}
        <div className="bg-white border border-brand-sand rounded-xl p-8 md:p-12 shadow-none min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {/* 1. START STEP */}
            {currentStep === 0 && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-center space-y-6"
              >
                <div className="w-16 h-16 bg-brand-sand/40 rounded-full flex items-center justify-center mx-auto text-brand-olive border border-brand-sand shadow-none">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif-kr text-xl md:text-2xl font-light text-brand-ink">
                    당신의 일상과 감각을 위한 한 병의 포도주
                  </h3>
                  <p className="font-serif-kr text-xs md:text-sm text-stone-500 font-light leading-relaxed max-w-lg mx-auto">
                    우리가 채우고자 하는 것은 단지 술이 아닌, 당신의 무드와 고결한 시간입니다. 
                    세 가지 사임 에디션 중 당신에게 가장 어울리는 한국의 맛과 서사를 찾아보십시오.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    onClick={startQuiz}
                    className="bg-[#1D1D1B] hover:bg-[#5A5A40] text-brand-cream hover:text-white transition-colors duration-300 px-8 py-3.5 rounded-full border border-transparent font-sans text-[10px] uppercase tracking-[0.2em] font-semibold cursor-pointer shadow-none inline-flex items-center gap-2"
                  >
                    <span>Start Taste Finder</span>
                    <ArrowRight className="w-4 h-4 text-brand-cream/80" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* 2. QUESTION STEPS */}
            {currentStep > 0 && currentStep <= quizQuestions.length && (
              <motion.div
                key={`question-${currentStep}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Step indicator */}
                <div className="flex justify-between items-center border-b border-brand-sand pb-4">
                  <span className="font-sans text-[10px] uppercase tracking-widest text-brand-olive font-semibold">
                    Question 0{currentStep} of 0{quizQuestions.length}
                  </span>
                  <div className="flex gap-1.5">
                    {quizQuestions.map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 transition-all duration-300 ${
                          i + 1 === currentStep ? "w-8 bg-brand-olive" : "w-2 bg-brand-sand"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Question */}
                <div className="space-y-2">
                  <h3 className="font-serif-kr text-lg md:text-xl font-light text-brand-ink leading-relaxed">
                    {quizQuestions[currentStep - 1].question}
                  </h3>
                  <p className="font-sans text-[10px] text-stone-400 tracking-wider">
                    {quizQuestions[currentStep - 1].englishQuestion}
                  </p>
                </div>

                {/* Options List */}
                <div className="flex flex-col gap-3">
                  {quizQuestions[currentStep - 1].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(option.score)}
                      className="group w-full p-4 md:p-5 rounded-lg border border-brand-sand hover:border-brand-olive hover:bg-brand-sand/15 transition-all duration-300 text-left flex justify-between items-center cursor-pointer bg-stone-50/10"
                    >
                      <div className="space-y-1 pr-4">
                        <p className="font-serif-kr text-sm text-stone-700 font-light group-hover:text-brand-ink transition-colors">
                          {option.text}
                        </p>
                        <p className="font-sans text-[9px] uppercase tracking-wider text-stone-400 group-hover:text-stone-500 transition-colors">
                          {option.englishText}
                        </p>
                      </div>
                      <div className="w-4 h-4 rounded-full border border-brand-sand group-hover:border-brand-olive group-hover:bg-brand-olive flex items-center justify-center flex-shrink-0 transition-colors">
                        <div className="w-1.5 h-1.5 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* 3. RESULT STEP */}
            {currentStep > quizQuestions.length && recommendedWine && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-8"
              >
                {/* Result Stamp Card */}
                <div className="border border-brand-sand rounded-xl p-6 md:p-8 bg-stone-50/50 shadow-none relative overflow-hidden">
                  {/* Decorative background circle */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 border border-brand-olive/20 rounded-full flex items-center justify-center rotate-12 select-none pointer-events-none">
                    <span className="font-sans text-[7px] text-brand-olive tracking-[0.2em] font-semibold text-center uppercase">
                      Saim Certified<br />Taste Match
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    {/* Bottle/Glass Column (4 cols) */}
                    <div className="md:col-span-4 flex justify-center">
                      <div className="relative group p-4 border border-brand-sand rounded-lg bg-white shadow-none max-w-[180px]">
                        <img
                          src={recommendedWine.imageUrl}
                          alt={recommendedWine.name}
                          className="h-44 object-contain mx-auto"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    {/* Description Column (8 cols) */}
                    <div className="md:col-span-8 space-y-4">
                      <div className="space-y-1">
                        <span className="font-sans text-[10px] tracking-[0.25em] text-brand-olive font-medium uppercase block">
                          YOUR PERFECT CUVÉE
                        </span>
                        <h3 className="font-serif-kr text-2xl font-light text-brand-ink">
                          {recommendedWine.name}
                        </h3>
                        <p className="font-serif-kr text-xs font-light text-brand-olive italic">
                          “{recommendedWine.tagline}”
                        </p>
                      </div>

                      <div className="w-12 h-[1px] bg-brand-ink/15" />

                      <p className="font-serif-kr text-xs md:text-sm text-stone-600 font-light leading-relaxed">
                        {recommendedWine.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-sans font-medium text-stone-400 tracking-wider">RECOMMENDED FOOD:</span>
                        {recommendedWine.pairing.slice(0, 2).map((item, index) => (
                          <span
                            key={index}
                            className="text-[10px] font-serif-kr text-stone-600 border border-brand-sand px-2 py-0.5 rounded-full bg-white"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-brand-sand pt-6">
                  <div className="flex items-center gap-2 text-stone-400 font-sans text-[10px] uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-brand-olive" />
                    <span>Calculated locally based on your profile</span>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={resetQuiz}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 border border-brand-ink/10 hover:border-brand-ink bg-transparent text-stone-700 text-[10px] uppercase tracking-widest font-sans font-medium py-3 px-5 rounded-full cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-stone-400" />
                      <span>Retry</span>
                    </button>
                    <button
                      onClick={scrollToCollections}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 bg-[#1D1D1B] hover:bg-[#5A5A40] text-white text-[10px] uppercase tracking-widest font-sans font-semibold py-3 px-6 rounded-full cursor-pointer border border-transparent transition-all"
                    >
                      <Award className="w-3.5 h-3.5 text-brand-cream/80" />
                      <span>View Collections</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
