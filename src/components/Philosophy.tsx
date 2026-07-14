import { Sparkles, Heart, Quote } from "lucide-react";
import { motion } from "motion/react";

export default function Philosophy() {
  return (
    <section id="philosophy" className="py-24 md:py-32 bg-brand-cream border-b border-brand-sand relative overflow-hidden">
      {/* Decorative Traditional Korean Starry Night background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#5A5A40_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="max-w-2xl mx-auto px-6 relative z-10 flex flex-col items-center text-center space-y-8">
        <div className="space-y-3">
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-brand-olive font-medium block">
            BRAND PHILOSOPHY
          </span>
          <h2 className="font-serif-kr text-3xl md:text-4xl font-light tracking-wider text-brand-ink leading-snug">
            절제된 아름다움, 깊은 시간의 흔적
          </h2>
        </div>

        <div className="w-16 h-[1px] bg-brand-ink/20" />

        <div className="space-y-6 font-serif-kr text-xs md:text-sm text-stone-600 font-light leading-relaxed max-w-xl">
          <p>
            사임은 화려한 포장과 자극적인 수식보다, 본연의 품격과 채워지지 않은 여백에 집중합니다. 
            한 잔의 술이 입안을 고요하게 장식하고 스쳐 갈 때, 비로소 잔잔하게 고개 드는 묵직한 가치들을 추구합니다.
          </p>
          <p>
            잔잔하지만 오래 기억되는 맛, 단정하면서도 품격 있는 병의 형태, 그리고 시간이 지나도 변하지 않는 우아함. 
            우리가 신사임당의 이야기와 조선의 깊고 단아한 선에서 찾아낸 철학적 균형은 오늘날 바쁜 일상을 사는 
            당신에게 깊은 울림의 시간이 되어 다가갑니다.
          </p>
        </div>

        <blockquote className="space-y-2 py-1 relative">
          <Quote className="w-8 h-8 text-brand-olive/10 mx-auto mb-1" />
          <p className="font-serif-kr text-base font-light text-brand-ink italic">
            “사임은 화려함보다 여백을, 자극보다 깊이를 선택합니다.”
          </p>
        </blockquote>
      </div>
    </section>
  );
}
