import { ShieldAlert, Wine, Heart, Calendar } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1D1D1B] text-stone-300 border-t border-brand-sand/10 py-16 md:py-24 relative overflow-hidden">
      {/* Subtle bottom traditional line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-olive/40" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12 relative z-10">
        {/* Top section: Brand & Tagline */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-stone-800 pb-10">
          <div className="space-y-3">
            <button
              onClick={handleScrollToTop}
              className="font-serif-kr font-light text-3xl text-brand-cream tracking-widest hover:text-brand-olive transition-colors text-left cursor-pointer"
            >
              사임 (SAIM)
            </button>
            <p className="font-serif-kr text-xs text-brand-cream/60 font-light tracking-widest uppercase">
              한 방울의 포도주에 담긴 품격, 조선 명가 예술의 현대적 재해석
            </p>
          </div>

          <div className="flex flex-col text-left md:text-right space-y-1">
            <span className="font-sans text-[10px] text-brand-olive uppercase tracking-widest font-semibold">
              Premium Korean Wine Showroom
            </span>
            <span className="text-xs text-stone-500 font-serif-kr">
              Inspired by the art of Shin Saimdang
            </span>
          </div>
        </div>

        {/* Middle section: Legal Warning Label (Required for authentic Korean Alcohol Brands) */}
        <div className="p-5 md:p-6 rounded-lg bg-stone-900/60 border border-stone-800 flex items-start gap-4">
          <ShieldAlert className="w-5 h-5 text-brand-olive flex-shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-sans text-[10px] uppercase font-bold text-brand-olive tracking-wider">
              경고 (Consumer Warning Notification)
            </h4>
            <p className="font-serif-kr text-[11px] md:text-xs text-stone-500 leading-relaxed font-light">
              지나친 음주는 뇌졸중, 기억력 손상이나 치매를 유발합니다. 임신 중 음주는 기형아 출생 위험을 높입니다. 
              사임(SAIM)은 건전하고 품격 있는 음주 문화를 지향하며, 19세 미만 청소년에게는 주류 제품을 판매 및 유통하지 않습니다.
            </p>
          </div>
        </div>

        {/* Bottom section: Credits, Copyright, Contact */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-stone-500 font-serif-kr">
          <div className="space-y-1.5 font-light">
            <p>© {currentYear} 주식회사 사임컴퍼니. All Rights Reserved.</p>
            <p className="text-[10px] text-stone-600">
              본 웹사이트는 프리미엄 한식 다이닝 주류 브랜드 '사임'의 브랜드 홍보 및 예술 쇼룸 가상 체험 전용 공간입니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 font-light">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-olive/60" />
              <span>연중무휴 온라인 쇼룸</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Wine className="w-3.5 h-3.5 text-brand-olive/60" />
              <span>가상 웰컴 시음 가능</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
