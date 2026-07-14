import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Wine, 
  Sparkles, 
  Heart, 
  ArrowRight, 
  Play, 
  Calendar, 
  Settings, 
  X, 
  RotateCcw, 
  Check, 
  Edit3,
  Type,
  Image as ImageIcon,
  Upload
} from "lucide-react";
import SaimLogo from "./components/SaimLogo";
import SectionBackground from "./components/SectionBackground";
import BackgroundUploader from "./components/BackgroundUploader";
import VideoUploader from "./components/VideoUploader";

const PRESET_VIDEOS = [
  { name: "피어나는 꽃 (Blooming Flower)", url: "https://assets.mixkit.co/videos/preview/mixkit-pink-flowers-blooming-in-time-lapse-43187-large.mp4" },
  { name: "자연의 계곡 (Forest Stream)", url: "https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-forest-2213-large.mp4" },
  { name: "정갈한 술잔 (Pouring Drink)", url: "https://assets.mixkit.co/videos/preview/mixkit-pouring-red-wine-into-a-glass-4706-large.mp4" }
];

// Define TypeScript structure for fully customizable text content
interface EditableContent {
  // 1. HERO
  heroSubtitle: string;
  heroTitle: string;
  heroTagline: string;
  
  // 2. BRAND STORY
  storyTitle: string;
  storyP1: string;
  storyP2: string;
  storyQuote: string;
  
  // 3. IDENTITY
  identityTitle: string;
  identityP1: string;
  identityP2: string;
  
  // 4. FILM
  filmTitle: string;
  filmDesc: string;
  filmLabel: string;
  filmVideo: string;
  
  // 5. PRODUCTS HERO
  productsTitle: string;
  productsDesc: string;
  
  // 6. PRODUCT 1 (묵포도도)
  prod1Title: string;
  prod1Desc: string;
  
  // 7. PRODUCT 2 (수박)
  prod2Title: string;
  prod2Desc: string;
  
  // 8. PRODUCT 3 (봉선화)
  prod3Title: string;
  prod3Desc: string;
  
  // 9. PRODUCT 4 (가지)
  prod4Title: string;
  prod4Desc: string;
  
  // 10. TASTE NOTE
  tableTitle: string;
  tableDesc: string;

  // 11. BACKGROUND IMAGE
  heroBgImage: string;
  heroBgOpacity: number;
  storyBgImage: string;
  storyBgOpacity: number;
  identityBgImage: string;
  identityBgOpacity: number;
  filmBgImage: string;
  filmBgOpacity: number;
  productsBgImage: string;
  productsBgOpacity: number;
  teamBgImage: string;
  teamBgOpacity: number;

  // 12. INTRO COVER
  introText: string;
  introTextSize: number;

  // 13. TEAM SECTION
  teamTitle: string;
  teamDesc: string;
  
  member1Name: string;
  member1Role: string;
  member1Desc: string;
  member1Image: string;

  member2Name: string;
  member2Role: string;
  member2Desc: string;
  member2Image: string;

  member3Name: string;
  member3Role: string;
  member3Desc: string;
  member3Image: string;

  member4Name: string;
  member4Role: string;
  member4Desc: string;
  member4Image: string;

  // 14. OPTIONAL CATEGORY SPANS
  storyCategory: string;
  identityCategory: string;
  filmCategory: string;
  productsCategory: string;
  teamCategory: string;

  // 15. PRODUCT IMAGES
  prod1Image: string;
  prod2Image: string;
  prod3Image: string;
  prod4Image: string;

  // 16. ADJUSTABLE FONT SIZES
  heroTitleSize?: number;
  heroTaglineSize?: number;
  storyTitleSize?: number;
  storyP1Size?: number;
  storyP2Size?: number;
  storyQuoteSize?: number;
  productsTitleSize?: number;
  productsDescSize?: number;
  identityTitleSize?: number;
  identityDescSize?: number;
  filmTitleSize?: number;
  filmDescSize?: number;
  teamTitleSize?: number;
  teamDescSize?: number;
}

const DEFAULT_CONTENT: EditableContent = {
  heroSubtitle: "BLOOM, ESSENCE OF CREATION",
  heroTitle: "신사임당이 자연을 화폭에 담았다면, 우리는 자연을 술에 담습니다.",
  heroTagline: "술을 마시고 영감을 꽃 피워 보세요.",
  
  storyCategory: "",
  identityCategory: "",
  filmCategory: "",
  productsCategory: "",
  teamCategory: "",
  
  storyTitle: "얼룩에서 피어난\n영원한 기록",
  storyP1: "오백 년 가까이, 신사임당은 '현모양처'라는 한 장의 초상으로만 기억되어 왔습니다. 그러나 그녀가 남긴 「초충도」와 「묵포도도」를 들여다보면, 그 안엔 자연을 가장 예민하게 관찰하고 스스로의 언어로 화폭에 옮긴 시대를 앞선 크리에이터의 시선이 있습니다. 사임은 그녀를 어머니가 아닌 예술가로 다시 읽는 브랜드입니다.",
  storyP2: "비단 치마에 묻은 술 얼룩을 지워야 할 오염이 아닌 새로운 생명의 바탕으로 보아, 탐스러운 「묵포도도」를 피워낸 사임당의 일화에서 영감을 얻었습니다. 인생의 예기치 못한 얼룩과 실수의 순간마저 예술적 영감으로 승화시키고자 하는 오늘의 크리에이터들을 위한 프리미엄 전통주입니다.",
  storyQuote: "예술은 찰나의 흔적을 영원으로 기록하고,\n술은 영원한 고민을 찰나의 망각으로 씻어냅니다.",
  
  identityTitle: "머무르는 '사임당(師任堂)'에서\n흘러가는 '사임(師任)'으로",
  identityP1: "이름에서 한 글자를 덜어내듯, 술에서도 군더더기를 덜어냈습니다.\n정제당을 더하지 않고(Zero Sugar) 발효와 증류의 시간으로 자연스러운 단맛을 은은하게 끌어냈습니다.",
  identityP2: "— 몸의 감각을 세심히 살피며 유연한 감각을 깨우는, 오늘의 크리에이터를 위한 선택입니다.",
  
  filmTitle: "Blossom, 얼룩에서 피어난 첫번째 포도",
  filmDesc: "술 얼룩조차 예술로 승화시킨 사임당의 「묵포도도」 정신을 이어받아, 브랜드 사임의 세계관을 여는 첫 번째 과실 증류주 라인업입니다. 예기치 못한 순간의 흔적을 영원한 예술로 남긴, 사임의 시그니처 브랜드 필름을 만나보세요.",
  filmLabel: "Brand Film — “墨葡萄圖” 3:40",
  filmVideo: "",
  
  productsTitle: "초충도의 세계관에서 피어난\n네 가지 자연의 술",
  productsDesc: "신사임당의 화폭 속 생명들을 하나씩 술로 옮겨 담았습니다.\n잔을 바꿔가며 사임의 세계를 감상해 보세요.",
  
  prod1Title: "초충도 — 묵포도도",
  prod1Desc: "술 얼룩조차 예술로 승화시킨 사임당의 「묵포도도」 정신을 계승하여, 검은 먹의 농담(濃淡) 같은 깊은 풍미를 구현한 프리미엄 포도 증류주.",
  
  prod2Title: "초충도 — 수박",
  prod2Desc: "초충도 속 탐스러운 수박의 청량함과 생명력을 담아내어, 청량하고 맑게 퍼지는 자연의 정수를 그대로 옮겼습니다.",
  
  prod3Title: "초충도 — 봉선화",
  prod3Desc: "절제와 세밀함의 상징인 정갈한 찻물처럼, 맑고 깨끗한 주질 속에 손톱 끝 붉게 물들이던 여름날의 꽃향을 은은히 녹여냈습니다.",
  
  prod4Title: "초충도 — 가지",
  prod4Desc: "절제와 세밀함의 상징인 정갈한 찻물처럼, 맑고 깨끗한 주질에 보랏빛 가지의 깊은 여운을 담담하게 담았습니다.",
  
  prod1Image: "/assets/prod1_mukpodo.svg",
  prod2Image: "/assets/prod2_watermelon.svg",
  prod3Image: "/assets/prod3_bongseonhwa.svg",
  prod4Image: "/assets/prod4_eggplant.svg",
  
  tableTitle: "네 가지 술, 네 가지 결",
  tableDesc: "모든 라인업은 정제당을 더하지 않은 무가당(Zero Sugar) 증류주입니다. 향과 맛, 여운의 결을 미리 가늠해 보세요.",

  // 11. BACKGROUND IMAGE
  heroBgImage: "/assets/hero_bg.svg",
  heroBgOpacity: 0.12,
  storyBgImage: "/assets/story_bg.svg",
  storyBgOpacity: 0.1,
  identityBgImage: "/assets/identity_bg.svg",
  identityBgOpacity: 0.08,
  filmBgImage: "/assets/film_bg.svg",
  filmBgOpacity: 0.08,
  productsBgImage: "/assets/products_bg.svg",
  productsBgOpacity: 0.08,
  teamBgImage: "/assets/team_bg.svg",
  teamBgOpacity: 0.08,

  // 12. INTRO COVER
  introText: "프리미엄 헤리티지 주류 브랜드 사임 師任",
  introTextSize: 15,

  // 13. TEAM SECTION
  teamTitle: "영감을 빚는 사람들",
  teamDesc: "자연을 깊이 관찰하고 전통을 복원하며 새로운 영감을 구현하는 사임의 핵심 크리에이티브 팀입니다.",
  
  member1Name: "김도경 (Do-gyeong Kim)",
  member1Role: "Master Brewer / 도가 마스터",
  member1Desc: "전통 발효의 시간 위에 현대적인 순수함을 빚어내며 사임의 시그어 주질을 세심히 완성합니다.",
  member1Image: "/assets/member1_brewer.svg",

  member2Name: "이서율 (Seo-yul Lee)",
  member2Role: "Creative Director / 크리에이티브 디렉터",
  member2Desc: "사임당의 화폭 속 고결한 선과 기운을 현대적 디자인과 시각 예술적 가치로 복원합니다.",
  member2Image: "/assets/member2_director.svg",

  member3Name: "박정연 (Jung-yeon Park)",
  member3Role: "Scent Alchemist / 향기 디자이너",
  member3Desc: "풀잎과 이슬, 여름날 꽃과 잘 익은 포도의 자연 그대로의 숨결을 주액 속에 섬세하게 녹여냅니다.",
  member3Image: "/assets/member3_designer.svg",

  member4Name: "한태윤 (Tae-yun Han)",
  member4Role: "Brand Architect / 브랜드 아키텍트",
  member4Desc: "인생의 예기치 못한 얼룩과 실수를 영원한 예술적 영감으로 승화시키는 브랜드 사임의 여정을 총괄합니다.",
  member4Image: "/assets/member4_architect.svg",

  // Default font sizes
  heroTitleSize: 44,
  heroTaglineSize: 20,
  storyTitleSize: 38,
  storyP1Size: 19,
  storyP2Size: 19,
  storyQuoteSize: 20,
  productsTitleSize: 40,
  productsDescSize: 17,
  identityTitleSize: 30,
  identityDescSize: 17,
  filmTitleSize: 30,
  filmDescSize: 17,
  teamTitleSize: 40,
  teamDescSize: 16
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"brand" | "products" | "team">("brand");
  const [brandSubSection, setBrandSubSection] = useState<"story" | "identity" | "film">("story");
  const [content, setContent] = useState<EditableContent>(DEFAULT_CONTENT);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // Customizer accordion state
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [selectedBgSection, setSelectedBgSection] = useState<string>("hero");

  // Refs for product image files
  const fileInputRef1 = useRef<HTMLInputElement>(null);
  const fileInputRef2 = useRef<HTMLInputElement>(null);
  const fileInputRef3 = useRef<HTMLInputElement>(null);
  const fileInputRef4 = useRef<HTMLInputElement>(null);

  // Drag states for product images
  const [activeDragId, setActiveDragId] = useState<number | null>(null);

  // Handle uploading product images
  const handleProductImageFile = (file: File, prodNum: number) => {
    if (!file.type.startsWith("image/")) {
      alert("이미지 파일(*.png, *.jpg, *.jpeg, *.webp 등)만 업로드할 수 있습니다.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === "string") {
        handleUpdateField(`prod${prodNum}Image` as any, e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleProdDragOver = (e: React.DragEvent, id: number) => {
    e.preventDefault();
    setActiveDragId(id);
  };

  const handleProdDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setActiveDragId(null);
  };

  const handleProdDrop = (e: React.DragEvent, id: number) => {
    e.preventDefault();
    setActiveDragId(null);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleProductImageFile(e.dataTransfer.files[0], id);
    }
  };

  const handleProdFileChange = (e: React.ChangeEvent<HTMLInputElement>, id: number) => {
    if (e.target.files && e.target.files.length > 0) {
      handleProductImageFile(e.target.files[0], id);
    }
  };

  const triggerProdFileInput = (id: number) => {
    if (id === 1) fileInputRef1.current?.click();
    else if (id === 2) fileInputRef2.current?.click();
    else if (id === 3) fileInputRef3.current?.click();
    else if (id === 4) fileInputRef4.current?.click();
  };

  // Load customized content from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("saim_custom_content");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Fallback fields if user loaded old schema
        setContent({ ...DEFAULT_CONTENT, ...parsed });
      } catch (e) {
        console.error("Failed to parse custom Saim content", e);
      }
    }
  }, []);

  // Update specific text field helper
  const handleUpdateField = <K extends keyof EditableContent>(key: K, value: EditableContent[K]) => {
    setContent(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // Save changes to localStorage
  const handleSave = () => {
    localStorage.setItem("saim_custom_content", JSON.stringify(content));
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  // Reset to original default texts
  const handleReset = () => {
    if (window.confirm("모든 브랜드 문구를 원래 텍스트로 초기화하시겠습니까?")) {
      setContent(DEFAULT_CONTENT);
      localStorage.removeItem("saim_custom_content");
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }
  };

  // Smooth scroll to top on tab switch
  const handleTabSwitch = (tab: "brand" | "products" | "team") => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="hanji min-h-screen relative text-[#2b2620] selection:bg-[#c9a765] selection:text-[#f4efe6]">
      
      {/* ============ NAVIGATION ============ */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-1.5 hover:h-20 bg-[#a6813c]/40 hover:bg-white/85 backdrop-blur-none hover:backdrop-blur-md border-b border-transparent hover:border-[#2b2620]/15 transition-all duration-500 ease-out group">
        <div className="absolute top-0 left-0 right-0 max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-500">
          <button 
            onClick={() => handleTabSwitch("brand")} 
            className="flex items-baseline gap-2 select-none cursor-pointer"
            aria-label="Brand 페이지로 이동"
          >
            <span className="font-serif-kr text-2xl md:text-[26px] tracking-wide text-[#2b2620]">사임</span>
            <span className="font-garamond text-sm md:text-base text-[#8a8272]">師任</span>
          </button>
          
          <div className="hidden sm:flex items-center gap-10 font-serif-kr text-[15px]">
            <button 
              onClick={() => handleTabSwitch("brand")} 
              className={`nav-tab pb-1 transition-colors ${activeTab === "brand" ? "active font-medium" : ""}`}
            >
              Brand
            </button>
            <button 
              onClick={() => handleTabSwitch("products")} 
              className={`nav-tab pb-1 transition-colors ${activeTab === "products" ? "active font-medium" : ""}`}
            >
              Products
            </button>
            <button 
              onClick={() => handleTabSwitch("team")} 
              className={`nav-tab pb-1 transition-colors ${activeTab === "team" ? "active font-medium" : ""}`}
            >
              Team
            </button>
          </div>

          {/* Quick Customizer Toggle in Header */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsCustomizerOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#a6813c] text-[#f4efe6] font-serif-kr text-xs hover:bg-[#c9a765] transition-all hover:scale-105 shadow-sm active:scale-95"
            >
              <Settings className="w-3.5 h-3.5 animate-spin-slow" />
              <span>문구 편집</span>
            </button>

            <div className="sm:hidden flex items-center gap-2 font-serif-kr text-[13px]">
              <button 
                onClick={() => handleTabSwitch("brand")} 
                className={`nav-tab px-2 py-1 transition-colors ${activeTab === "brand" ? "active font-medium" : ""}`}
              >
                Brand
              </button>
              <button 
                onClick={() => handleTabSwitch("products")} 
                className={`nav-tab px-2 py-1 transition-colors ${activeTab === "products" ? "active font-medium" : ""}`}
              >
                Products
              </button>
              <button 
                onClick={() => handleTabSwitch("team")} 
                className={`nav-tab px-2 py-1 transition-colors ${activeTab === "team" ? "active font-medium" : ""}`}
              >
                Team
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ============ GLOBAL VERTICAL HANJA NAV (persists across pages) ============ */}
      <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 select-none transition-opacity duration-300 opacity-60 hover:opacity-100">
        <button 
          onClick={() => handleTabSwitch("brand")} 
          className="font-serif-kr text-[13px] text-[#8a8272] hover:text-[#2b2620] [writing-mode:vertical-rl] tracking-[0.5em] cursor-pointer transition-colors"
          aria-label="Brand 페이지로 이동"
        >
          師任堂
        </button>
        <span className="font-serif-kr text-[13px] text-[#8a8272] [writing-mode:vertical-rl]">・</span>
        <button 
          onClick={() => handleTabSwitch("products")} 
          className="font-serif-kr text-[13px] text-[#8a8272] hover:text-[#2b2620] [writing-mode:vertical-rl] tracking-[0.5em] cursor-pointer transition-colors"
          aria-label="Products 페이지로 이동"
        >
          傳統酒類
        </button>
        <span className="font-serif-kr text-[13px] text-[#8a8272] [writing-mode:vertical-rl]">・</span>
        <button 
          onClick={() => handleTabSwitch("team")} 
          className="font-serif-kr text-[13px] text-[#8a8272] hover:text-[#2b2620] [writing-mode:vertical-rl] tracking-[0.5em] cursor-pointer transition-colors"
          aria-label="Team 페이지로 이동"
        >
          創造家
        </button>
      </div>

      {/* ============================================================ */}
      {/* ============ PANEL 1 : 브랜드 소개 & 영상 ============ */}
      {/* ============================================================ */}
      <AnimatePresence mode="wait">
        {activeTab === "brand" && (
          <motion.main
            key="brand"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 pt-20"
          >
            {/* INTRO COVER PAGE (표지 앞 인트로 페이지) */}
            <section 
              onClick={() => {
                window.scrollTo({
                  top: window.innerHeight,
                  behavior: "smooth"
                });
              }}
              className="relative h-[90vh] flex items-center justify-center overflow-hidden border-b border-[#221d18]/5 bg-transparent cursor-pointer group opacity-0 hover:opacity-100 transition-opacity duration-500"
            >
              {/* Centered Saim Logo with pristine, modern studio styling & brand text */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="flex flex-col items-center justify-center space-y-6 text-center select-none"
              >
                <SaimLogo className="w-44 h-88 md:w-52 md:h-104 text-[#6b2737] hover:text-[#801D24] transition-colors duration-700" />
                <p 
                  style={{ fontSize: `${content.introTextSize || 15}px` }}
                  className="font-serif-kr text-[#544f48] tracking-[0.25em] font-light pt-2 transition-colors duration-500 group-hover:text-[#a6813c] whitespace-pre-line"
                >
                  {content.introText}
                </p>
              </motion.div>
              
              <div className="absolute bottom-8 text-[11px] font-sans text-[#827b72] tracking-[0.25em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                Click or Scroll to Explore
              </div>
            </section>

            {/* HERO (메인 표지) */}
            <section className="relative min-h-[92vh] flex items-center overflow-hidden">
              <SectionBackground imageUrl={content.heroBgImage} opacity={content.heroBgOpacity} />
              <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 w-full py-28 text-center flex flex-col justify-center items-center space-y-8">
                <h1 
                  style={{ fontSize: content.heroTitleSize ? `clamp(${Math.round(content.heroTitleSize * 0.72)}px, 4.5vw, ${content.heroTitleSize}px)` : undefined }}
                  className="font-serif-kr font-light leading-[1.65] text-[#221d18] max-w-3xl whitespace-pre-line mx-auto"
                >
                  {content.heroTitle}
                </h1>
                <p 
                  style={{ fontSize: content.heroTaglineSize ? `clamp(${Math.round(content.heroTaglineSize * 0.9)}px, 2vw, ${content.heroTaglineSize}px)` : undefined }}
                  className="font-serif-kr text-[#544f48] tracking-wide"
                >
                  {content.heroTagline}
                </p>
                <p className="font-garamond italic tracking-[0.3em] text-[13px] md:text-sm text-[#a6813c] uppercase">
                  {content.heroSubtitle}
                </p>
              </div>
            </section>

            {/* BRAND STORY / IDENTITY / FILM TAB SELECTOR */}
            <section id="brand-tabs-nav" className="relative pt-24 pb-8 border-t border-[#2b2620]/15">
              <div className="max-w-4xl mx-auto px-6 md:px-10 flex flex-col items-center">
                <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 border-b border-[#2b2620]/10 pb-4 w-full max-w-lg">
                  <button 
                    onClick={() => setBrandSubSection("story")}
                    className="relative pb-2 focus:outline-none cursor-pointer group"
                  >
                    <span className={`block text-[11px] sm:text-[12px] tracking-label uppercase font-garamond transition-all duration-300 ${
                      brandSubSection === "story" 
                        ? "text-[#6b2737] font-semibold scale-105" 
                        : "text-[#8a8272] group-hover:text-[#2b2620]"
                    }`}>
                      Brand Story
                    </span>
                    {brandSubSection === "story" && (
                      <motion.div 
                        layoutId="activeSubUnderline" 
                        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#6b2737]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>

                  <button 
                    onClick={() => setBrandSubSection("identity")}
                    className="relative pb-2 focus:outline-none cursor-pointer group"
                  >
                    <span className={`block text-[11px] sm:text-[12px] tracking-label uppercase font-garamond transition-all duration-300 ${
                      brandSubSection === "identity" 
                        ? "text-[#6b2737] font-semibold scale-105" 
                        : "text-[#8a8272] group-hover:text-[#2b2620]"
                    }`}>
                      Identity
                    </span>
                    {brandSubSection === "identity" && (
                      <motion.div 
                        layoutId="activeSubUnderline" 
                        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#6b2737]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>

                  <button 
                    onClick={() => setBrandSubSection("film")}
                    className="relative pb-2 focus:outline-none cursor-pointer group"
                  >
                    <span className={`block text-[11px] sm:text-[12px] tracking-label uppercase font-garamond transition-all duration-300 ${
                      brandSubSection === "film" 
                        ? "text-[#6b2737] font-semibold scale-105" 
                        : "text-[#8a8272] group-hover:text-[#2b2620]"
                    }`}>
                      Brand Film
                    </span>
                    {brandSubSection === "film" && (
                      <motion.div 
                        layoutId="activeSubUnderline" 
                        className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#6b2737]"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                </div>
              </div>
            </section>

            <AnimatePresence mode="wait">
              {brandSubSection === "story" && (
                <motion.section 
                  key="story"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="relative pt-16 md:pt-24 pb-28 md:pb-36"
                >
                  <SectionBackground imageUrl={content.storyBgImage} opacity={content.storyBgOpacity} />
                  <div className="max-w-4xl mx-auto px-6 md:px-10 z-10 relative">
                    <div className="flex items-start gap-3 mb-10">
                      <div>
                        {content.storyCategory && (
                          <span className="block text-[11px] tracking-label uppercase text-[#6b2737] font-garamond mb-6 font-semibold">
                            {content.storyCategory}
                          </span>
                        )}
                        <h2 
                          style={{ fontSize: content.storyTitleSize ? `clamp(${Math.round(content.storyTitleSize * 0.73)}px, 4vw, ${content.storyTitleSize}px)` : undefined }}
                          className="font-serif-kr font-normal leading-snug text-[#2b2620] whitespace-pre-line"
                        >
                           {content.storyTitle}
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-8 font-serif-kr leading-[2.1] text-[#5c564c] tracking-wide">
                      <p 
                        style={{ fontSize: content.storyP1Size ? `clamp(${Math.round(content.storyP1Size * 0.84)}px, 1.8vw, ${content.storyP1Size}px)` : undefined }}
                        className="whitespace-pre-line"
                      >
                        {content.storyP1}
                      </p>

                      <p 
                        style={{ fontSize: content.storyP2Size ? `clamp(${Math.round(content.storyP2Size * 0.84)}px, 1.8vw, ${content.storyP2Size}px)` : undefined }}
                        className="whitespace-pre-line"
                      >
                        {content.storyP2}
                      </p>
                    </div>

                    <p 
                      style={{ fontSize: content.storyQuoteSize ? `clamp(${Math.round(content.storyQuoteSize * 0.85)}px, 2vw, ${content.storyQuoteSize}px)` : undefined }}
                      className="mt-10 font-garamond italic text-[#2b2620] border-l border-[#2b2620]/15 pl-6 leading-relaxed whitespace-pre-line"
                    >
                      {content.storyQuote}
                    </p>
                  </div>
                </motion.section>
              )}

              {brandSubSection === "identity" && (
                <motion.section 
                  key="identity"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="relative pt-16 md:pt-24 pb-28 md:pb-36"
                >
                  <SectionBackground imageUrl={content.identityBgImage} opacity={content.identityBgOpacity} />
                  <div className="max-w-4xl mx-auto px-6 md:px-10 z-10 relative">
                    <div className="flex items-start gap-3">
                      <div>
                        {content.identityCategory && (
                          <span className="block text-[11px] tracking-label uppercase text-[#6b2737] font-garamond mb-6 font-semibold">
                            {content.identityCategory}
                          </span>
                        )}
                        <h4 
                          style={{ fontSize: content.identityTitleSize ? `clamp(${Math.round(content.identityTitleSize * 0.73)}px, 3.5vw, ${content.identityTitleSize}px)` : undefined }}
                          className="font-serif-kr font-normal text-[#2b2620] mb-6 leading-snug whitespace-pre-line"
                        >
                          {content.identityTitle}
                        </h4>
                        <p 
                          style={{ fontSize: content.identityDescSize ? `clamp(${Math.round(content.identityDescSize * 0.85)}px, 1.8vw, ${content.identityDescSize}px)` : undefined }}
                          className="font-serif-kr leading-[2] text-[#5c564c] tracking-wide mb-6 whitespace-pre-line"
                        >
                          {content.identityP1}
                        </p>
                        <p 
                          style={{ fontSize: content.identityDescSize ? `clamp(${Math.round(content.identityDescSize * 0.85)}px, 1.8vw, ${content.identityDescSize}px)` : undefined }}
                          className="font-serif-kr text-[#6b2737] leading-[2] whitespace-pre-line"
                        >
                          {content.identityP2}
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                          <span className="inline-flex items-center justify-center text-center text-[11px] tracking-label uppercase font-garamond text-[#5c564c] border border-[#2b2620]/15 rounded-full px-4 py-1.5 bg-[#faf6ee]/50">Zero Sugar</span>
                          <span className="inline-flex items-center justify-center text-center text-[11px] tracking-label uppercase font-garamond text-[#5c564c] border border-[#2b2620]/15 rounded-full px-4 py-1.5 bg-[#faf6ee]/50">Korean Ingredients</span>
                          <span className="inline-flex items-center justify-center text-center text-[11px] tracking-label uppercase font-garamond text-[#5c564c] border border-[#2b2620]/15 rounded-full px-4 py-1.5 bg-[#faf6ee]/50">Slow Brewing</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.section>
              )}

              {brandSubSection === "film" && (
                <motion.section 
                  key="film"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="relative pt-16 md:pt-24 pb-28 md:pb-36"
                >
                  <SectionBackground imageUrl={content.filmBgImage} opacity={content.filmBgOpacity} />
                  <div className="max-w-4xl mx-auto px-6 md:px-10 z-10 relative">
                    <div className="max-w-3xl mx-auto">
                      <div className="flex items-start gap-3 mb-6">
                        <div>
                          {content.filmCategory && (
                            <span className="block text-[11px] tracking-label uppercase text-[#6b2737] font-garamond mb-6 font-semibold">
                              {content.filmCategory}
                            </span>
                          )}
                          <h3 
                            style={{ fontSize: content.filmTitleSize ? `clamp(${Math.round(content.filmTitleSize * 0.73)}px, 3.5vw, ${content.filmTitleSize}px)` : undefined }}
                            className="font-serif-kr font-normal text-[#2b2620] leading-snug"
                          >
                            {content.filmTitle}
                          </h3>
                        </div>
                      </div>
                      <p 
                        style={{ fontSize: content.filmDescSize ? `clamp(${Math.round(content.filmDescSize * 0.85)}px, 1.8vw, ${content.filmDescSize}px)` : undefined }}
                        className="mb-12 font-serif-kr leading-[2] text-[#5c564c] tracking-wide max-w-none whitespace-pre-line"
                      >
                        {content.filmDesc}
                      </p>
                    </div>

                    {/* video mock or actual video */}
                    <div className="relative mx-auto max-w-3xl aspect-video rounded-sm overflow-hidden shadow-[0_40px_80px_-30px_rgba(43,38,32,0.35)] border border-[#2b2620]/15 bg-[#2b2620]/5">
                      {content.filmVideo ? (
                        <video 
                          src={content.filmVideo} 
                          controls
                          playsInline
                          className="w-full h-full object-cover"
                          poster="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80"
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-br from-[#efe6d4] via-[#e7d9bd] to-[#d9c69f]"></div>

                          {/* ambient ink blooms */}
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="ink-bloom absolute w-40 h-40 rounded-full bg-[#2b2620]/20 blur-2xl animate-pulse"></div>
                            <div className="ink-bloom d2 absolute w-56 h-56 rounded-full bg-[#6b2737]/10 blur-3xl translate-x-24 -translate-y-10"></div>
                            <div className="ink-bloom d3 absolute w-32 h-32 rounded-full bg-[#2b2620]/15 blur-2xl -translate-x-28 translate-y-16"></div>
                          </div>

                          {/* silhouette bottle emerging */}
                          <svg className="drift absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 md:w-28 opacity-70" viewBox="0 0 100 220" fill="none">
                            <path d="M40 10 H60 V38 C60 45 68 50 72 62 C78 80 80 100 80 130 V205 C80 213 73 220 65 220 H35 C27 220 20 213 20 205 V130 C20 100 22 80 28 62 C32 50 40 45 40 38 Z"
                                  stroke="#2b2620" strokeWidth="1.3" fill="#f4efe6" fillOpacity="0.35"/>
                            <line x1="30" y1="150" x2="70" y2="150" stroke="#2b2620" strokeWidth="0.6" opacity="0.5"/>
                            <text x="50" y="180" textAnchor="middle" fontSize="9" fill="#2b2620" fontFamily="serif" opacity="0.6">師任</text>
                          </svg>

                          {/* play control and direct customizer link */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-transparent cursor-pointer group">
                            <div 
                              onClick={() => {
                                setIsCustomizerOpen(true);
                                setActiveSection("film");
                              }}
                              className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-[#2b2620]/50 bg-[#f4efe6]/70 backdrop-blur-sm flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-[#6b2737] group-hover:border-[#6b2737]"
                            >
                              <Play className="w-6 h-6 md:w-7 md:h-7 ml-1 text-[#2b2620] group-hover:text-white transition-colors" fill="currentColor" />
                            </div>
                            
                            <button
                              onClick={() => {
                                setIsCustomizerOpen(true);
                                setActiveSection("film");
                              }}
                              className="px-4 py-1.5 rounded-full border border-[#2b2620]/25 bg-[#faf6ee]/80 hover:bg-[#6b2737] hover:text-white text-[11px] font-serif-kr text-[#2b2620] transition-all duration-300 shadow-sm tracking-wide"
                            >
                              여기를 클릭하여 영상 업로드하기
                            </button>
                          </div>

                          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 flex items-center justify-between bg-gradient-to-t from-[#2b2620]/25 to-transparent">
                            <span className="font-garamond italic text-[13px] text-[#2b2620]">{content.filmLabel}</span>
                            <span className="text-[11px] tracking-label uppercase text-[#5c564c] font-garamond hidden sm:inline">Bloom, Essence of Creation</span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* CTA to product lineup */}
                    <div className="mt-24 flex flex-col items-center text-center gap-6">
                      <p className="font-serif-kr italic text-[20px] text-[#6b2737] tracking-wide">
                        얼룩에서 피어난 이야기는, 이제 네 가지 술로 이어집니다.
                      </p>
                      <button 
                        onClick={() => handleTabSwitch("products")} 
                        className="group flex items-center gap-2.5 font-serif-kr text-[15px] text-[#2b2620] border border-[#2b2620]/30 rounded-full pl-5 pr-4 py-2 bg-[#f4efe6] hover:bg-[#ebdcb9]/50 transition-colors cursor-pointer"
                      >
                        <span className="tracking-wide">제품 라인업</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </motion.section>
              )}

            </AnimatePresence>

            <footer className="relative py-14 border-t border-[#2b2620]/15 text-center bg-[#2b2620]/5 overflow-hidden">
              {/* Downward reflection effect of the preceding section background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                  style={{ 
                    backgroundImage: `url(${
                      brandSubSection === "story" 
                        ? content.storyBgImage 
                        : brandSubSection === "identity" 
                        ? content.identityBgImage 
                        : content.filmBgImage
                    })`,
                    transform: "scaleY(-1)",
                    opacity: 0.15,
                    filter: "blur(4px) brightness(1.05)"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f4efe6]/80 to-[#f4efe6]" />
              </div>
              <p className="relative z-10 font-garamond italic text-[13px] text-[#8a8272]">© 사임 (師任) — Bloom Your Creation</p>
            </footer>
          </motion.main>
        )}

        {/* ============================================================ */}
        {/* ============ PANEL 2 : 제품 라인업 ============ */}
        {/* ============================================================ */}
        {activeTab === "products" && (
          <motion.main
            key="products"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 pt-20"
          >
            <section className="relative py-24 md:py-32 border-b border-[#2b2620]/15">
              <SectionBackground imageUrl={content.productsBgImage} opacity={content.productsBgOpacity} />
              <div className="max-w-6xl mx-auto px-6 md:px-10 z-10 relative">
                <div className="flex items-start gap-3 mb-8">
                  <div>
                    {content.productsCategory && (
                      <span className="block text-[11px] tracking-label uppercase text-[#6b2737] font-garamond mb-6 font-semibold">
                        {content.productsCategory}
                      </span>
                    )}
                    <h2 
                      style={{ fontSize: content.productsTitleSize ? `clamp(${Math.round(content.productsTitleSize * 0.73)}px, 4vw, ${content.productsTitleSize}px)` : undefined }}
                      className="font-serif-kr font-normal leading-snug text-[#2b2620] max-w-2xl whitespace-pre-line"
                    >
                      {content.productsTitle}
                    </h2>
                    <p 
                      style={{ fontSize: content.productsDescSize ? `clamp(${Math.round(content.productsDescSize * 0.84)}px, 1.8vw, ${content.productsDescSize}px)` : undefined }}
                      className="mt-6 font-serif-kr text-[#5c564c] max-w-xl leading-relaxed whitespace-pre-line"
                    >
                      {content.productsDesc}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="relative py-20 md:py-28">
              <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-8">

                {/* SIGNATURE — 묵포도도 */}
                <div className="card-lift md:col-span-2 relative rounded-sm border border-[#2b2620]/15 bg-white overflow-hidden shadow-sm">
                  <div className="grid md:grid-cols-2">
                    <div className="relative p-10 md:p-14 flex flex-col justify-center order-2 md:order-1">
                      <span className="text-[11px] tracking-label uppercase text-[#a6813c] font-garamond mb-4 flex items-center gap-3">
                        Signature — 과실 증류주
                      </span>
                      <h3 className="font-serif-kr text-2xl md:text-[28px] text-[#2b2620] mb-3">{content.prod1Title}</h3>
                      <p className="font-serif-kr text-[15px] leading-[1.9] text-[#5c564c] mb-6 whitespace-pre-line">
                        {content.prod1Desc}
                      </p>
                      <div className="flex items-center gap-3 text-[13px] text-[#8a8272] font-garamond italic">
                        <span>Deep</span><span className="w-1.5 h-1.5 rounded-full bg-[#8a8272]"></span>
                        <span>Dense</span><span className="w-1.5 h-1.5 rounded-full bg-[#8a8272]"></span>
                        <span>Contemplative</span>
                      </div>
                    </div>
                    <div 
                      onDragOver={(e) => handleProdDragOver(e, 1)}
                      onDragLeave={handleProdDragLeave}
                      onDrop={(e) => handleProdDrop(e, 1)}
                      onClick={() => triggerProdFileInput(1)}
                      className={`relative order-1 md:order-2 min-h-[280px] md:min-h-[420px] bg-gradient-to-br from-white to-[#faf9f6] flex items-center justify-center overflow-hidden cursor-pointer group/uploader transition-all duration-300 ${
                        activeDragId === 1 ? "brightness-95 scale-[0.99] border-2 border-[#6b2737]" : ""
                      }`}
                      title="클릭하거나 이미지를 드래그하여 업로드"
                    >
                      <input 
                        type="file"
                        ref={fileInputRef1}
                        onChange={(e) => handleProdFileChange(e, 1)}
                        accept="image/*"
                        className="hidden"
                      />
                      <div className="absolute w-52 h-52 rounded-full bg-[#6b2737]/15 blur-3xl"></div>
                      <img 
                        src={content.prod1Image} 
                        alt="사임 초충도 묵포도도 병 이미지" 
                        className="relative h-[85%] w-auto object-contain drop-shadow-[0_25px_35px_rgba(43,38,32,0.25)] rounded-sm transition-transform duration-500 group-hover/uploader:scale-105" 
                      />
                      {/* Hover overlay with high polish */}
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover/uploader:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                        <div className="w-10 h-10 rounded-full bg-[#faf6ee] text-[#6b2737] flex items-center justify-center mb-2.5 shadow-md">
                          <Upload className="w-5 h-5 animate-pulse" />
                        </div>
                        <span className="font-serif-kr text-[13px] font-semibold tracking-wide">이미지 업로드 (클릭/드래그)</span>
                        <span className="text-[10px] text-white/80 font-sans mt-1">PNG, JPG, JPEG, WEBP</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3-up: 수박 / 봉선화 / 가지 */}
                <div className="md:col-span-2 grid md:grid-cols-3 gap-8 mt-16">

                  {/* 수박 */}
                  <div className="card-lift relative rounded-sm border border-[#2b2620]/15 bg-white overflow-hidden flex flex-col shadow-sm">
                    <div 
                      onDragOver={(e) => handleProdDragOver(e, 2)}
                      onDragLeave={handleProdDragLeave}
                      onDrop={(e) => handleProdDrop(e, 2)}
                      onClick={() => triggerProdFileInput(2)}
                      className={`relative h-52 bg-gradient-to-br from-white to-[#faf9f6] flex items-center justify-center overflow-hidden cursor-pointer group/uploader transition-all duration-300 ${
                        activeDragId === 2 ? "brightness-95 scale-[0.99] border-2 border-[#6b2737]" : ""
                      }`}
                      title="클릭하거나 이미지를 드래그하여 업로드"
                    >
                      <input 
                        type="file"
                        ref={fileInputRef2}
                        onChange={(e) => handleProdFileChange(e, 2)}
                        accept="image/*"
                        className="hidden"
                      />
                      <img 
                        src={content.prod2Image} 
                        alt="사임 초충도 수박 병 이미지" 
                        className="h-[92%] w-auto object-contain drop-shadow-[0_18px_24px_rgba(43,38,32,0.2)] rounded-sm transition-transform duration-500 group-hover/uploader:scale-105" 
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover/uploader:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                        <div className="w-8 h-8 rounded-full bg-[#faf6ee] text-[#6b2737] flex items-center justify-center mb-1.5 shadow-sm">
                          <Upload className="w-4 h-4 animate-bounce" />
                        </div>
                        <span className="font-serif-kr text-[11px] font-semibold tracking-wide">이미지 교체 (클릭/드래그)</span>
                      </div>
                    </div>
                    <div className="p-7 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] tracking-label uppercase text-[#a6813c] font-garamond">과실 증류주</span>
                      </div>
                      <h3 className="font-serif-kr text-lg text-[#2b2620] mb-2">{content.prod2Title}</h3>
                      <p className="font-serif-kr text-[13.5px] leading-[1.85] text-[#5c564c] mb-6 whitespace-pre-line">
                        {content.prod2Desc}
                      </p>
                      <div className="mt-auto pt-2 flex items-center gap-2 text-[12px] text-[#8a8272] font-garamond italic">
                        <span>Crisp</span><span className="w-1 h-1 rounded-full bg-[#8a8272]"></span>
                        <span>Bright</span><span className="w-1 h-1 rounded-full bg-[#8a8272]"></span>
                        <span>Vivid</span>
                      </div>
                    </div>
                  </div>

                  {/* 봉선화 */}
                  <div className="card-lift relative rounded-sm border border-[#2b2620]/15 bg-white overflow-hidden flex flex-col shadow-sm">
                    <div 
                      onDragOver={(e) => handleProdDragOver(e, 3)}
                      onDragLeave={handleProdDragLeave}
                      onDrop={(e) => handleProdDrop(e, 3)}
                      onClick={() => triggerProdFileInput(3)}
                      className={`relative h-52 bg-gradient-to-br from-white to-[#faf9f6] flex items-center justify-center overflow-hidden cursor-pointer group/uploader transition-all duration-300 ${
                        activeDragId === 3 ? "brightness-95 scale-[0.99] border-2 border-[#6b2737]" : ""
                      }`}
                      title="클릭하거나 이미지를 드래그하여 업로드"
                    >
                      <input 
                        type="file"
                        ref={fileInputRef3}
                        onChange={(e) => handleProdFileChange(e, 3)}
                        accept="image/*"
                        className="hidden"
                      />
                      <img 
                        src={content.prod3Image} 
                        alt="사임 초충도 봉선화 병 이미지" 
                        className="h-[92%] w-auto object-contain drop-shadow-[0_18px_24px_rgba(43,38,32,0.2)] rounded-sm transition-transform duration-500 group-hover/uploader:scale-105" 
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover/uploader:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                        <div className="w-8 h-8 rounded-full bg-[#faf6ee] text-[#6b2737] flex items-center justify-center mb-1.5 shadow-sm">
                          <Upload className="w-4 h-4 animate-bounce" />
                        </div>
                        <span className="font-serif-kr text-[11px] font-semibold tracking-wide">이미지 교체 (클릭/드래그)</span>
                      </div>
                    </div>
                    <div className="p-7 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] tracking-label uppercase text-[#a6813c] font-garamond">맑은 증류주</span>
                      </div>
                      <h3 className="font-serif-kr text-lg text-[#2b2620] mb-2">{content.prod3Title}</h3>
                      <p className="font-serif-kr text-[13.5px] leading-[1.85] text-[#5c564c] mb-6 whitespace-pre-line">
                        {content.prod3Desc}
                      </p>
                      <div className="mt-auto pt-2 flex items-center gap-2 text-[12px] text-[#8a8272] font-garamond italic">
                        <span>Delicate</span><span className="w-1 h-1 rounded-full bg-[#8a8272]"></span>
                        <span>Floral</span><span className="w-1 h-1 rounded-full bg-[#8a8272]"></span>
                        <span>Quiet</span>
                      </div>
                    </div>
                  </div>

                  {/* 가지 */}
                  <div className="card-lift relative rounded-sm border border-[#2b2620]/15 bg-white overflow-hidden flex flex-col shadow-sm">
                    <div 
                      onDragOver={(e) => handleProdDragOver(e, 4)}
                      onDragLeave={handleProdDragLeave}
                      onDrop={(e) => handleProdDrop(e, 4)}
                      onClick={() => triggerProdFileInput(4)}
                      className={`relative h-52 bg-gradient-to-br from-white to-[#faf9f6] flex items-center justify-center overflow-hidden cursor-pointer group/uploader transition-all duration-300 ${
                        activeDragId === 4 ? "brightness-95 scale-[0.99] border-2 border-[#6b2737]" : ""
                      }`}
                      title="클릭하거나 이미지를 드래그하여 업로드"
                    >
                      <input 
                        type="file"
                        ref={fileInputRef4}
                        onChange={(e) => handleProdFileChange(e, 4)}
                        accept="image/*"
                        className="hidden"
                      />
                      <img 
                        src={content.prod4Image} 
                        alt="사임 초충도 가지 병 이미지" 
                        className="h-[92%] w-auto object-contain drop-shadow-[0_18px_24px_rgba(43,38,32,0.2)] rounded-sm transition-transform duration-500 group-hover/uploader:scale-105" 
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover/uploader:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                        <div className="w-8 h-8 rounded-full bg-[#faf6ee] text-[#6b2737] flex items-center justify-center mb-1.5 shadow-sm">
                          <Upload className="w-4 h-4 animate-bounce" />
                        </div>
                        <span className="font-serif-kr text-[11px] font-semibold tracking-wide">이미지 교체 (클릭/드래그)</span>
                      </div>
                    </div>
                    <div className="p-7 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] tracking-label uppercase text-[#a6813c] font-garamond">맑은 증류주</span>
                      </div>
                      <h3 className="font-serif-kr text-lg text-[#2b2620] mb-2">{content.prod4Title}</h3>
                      <p className="font-serif-kr text-[13.5px] leading-[1.85] text-[#5c564c] mb-6 whitespace-pre-line">
                        {content.prod4Desc}
                      </p>
                      <div className="mt-auto pt-2 flex items-center gap-2 text-[12px] text-[#8a8272] font-garamond italic">
                        <span>Smooth</span><span className="w-1 h-1 rounded-full bg-[#8a8272]"></span>
                        <span>Deep</span><span className="w-1 h-1 rounded-full bg-[#8a8272]"></span>
                        <span>Calm</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </section>

            {/* TASTE NOTE */}
            <section className="relative py-20 md:py-28 border-t border-[#2b2620]/15">
              <div className="max-w-4xl mx-auto px-6 md:px-10">
                <div className="flex items-start gap-3 mb-4">
                  <div>
                    <span className="block text-[11px] tracking-label uppercase text-[#8a8272] font-garamond mb-6">Taste Note</span>
                    <h3 className="font-serif-kr text-2xl md:text-3xl text-[#2b2620]">{content.tableTitle}</h3>
                    <p className="mt-6 font-serif-kr text-[15px] md:text-[17px] leading-[2] text-[#5c564c] tracking-wide max-w-xl whitespace-pre-line">
                      {content.tableDesc}
                    </p>
                  </div>
                </div>

                <div className="mt-12 overflow-x-auto scrollbar-none">
                  <table className="w-full min-w-[600px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#2b2620]/15">
                        <th className="font-garamond text-[12px] tracking-label uppercase text-[#8a8272] font-normal py-4 pr-6">종류 · Line</th>
                        <th className="font-garamond text-[12px] tracking-label uppercase text-[#8a8272] font-normal py-4 pr-6">향 · Aroma</th>
                        <th className="font-garamond text-[12px] tracking-label uppercase text-[#8a8272] font-normal py-4 pr-6">맛 · Palate</th>
                        <th className="font-garamond text-[12px] tracking-label uppercase text-[#8a8272] font-normal py-4 pr-6">여운 · Finish</th>
                        <th className="font-garamond text-[12px] tracking-label uppercase text-[#8a8272] font-normal py-4">도수 · ABV</th>
                      </tr>
                    </thead>
                    <tbody className="font-serif-kr text-[14px] text-[#5c564c]">
                      <tr className="border-b border-[#2b2620]/15">
                        <td className="py-5 pr-6 text-[#2b2620] font-medium">묵포도도</td>
                        <td className="py-5 pr-6">잘 익은 흑포도와 은은한 먹향</td>
                        <td className="py-5 pr-6">묵직하고 농밀한, 깊은 단맛</td>
                        <td className="py-5 pr-6">오래 남는 그윽한 여운</td>
                        <td className="py-5 font-semibold">18%</td>
                      </tr>
                      <tr className="border-b border-[#2b2620]/15">
                        <td className="py-5 pr-6 text-[#2b2620] font-medium">수박</td>
                        <td className="py-5 pr-6">풋풋한 수박과 여름 풀내음</td>
                        <td className="py-5 pr-6">청량하고 산뜻한 단맛</td>
                        <td className="py-5 pr-6">짧고 깨끗하게 사라짐</td>
                        <td className="py-5 font-semibold">13%</td>
                      </tr>
                      <tr className="border-b border-[#2b2620]/15">
                        <td className="py-5 pr-6 text-[#2b2620] font-medium">봉선화</td>
                        <td className="py-5 pr-6">은은한 꽃향과 여린 풀잎</td>
                        <td className="py-5 pr-6">맑고 담백한 균형감</td>
                        <td className="py-5 pr-6">여릿하게 길게 이어짐</td>
                        <td className="py-5 font-semibold">15%</td>
                      </tr>
                      <tr>
                        <td className="py-5 pr-6 text-[#2b2620] font-medium">가지</td>
                        <td className="py-5 pr-6">잔잔한 흙내음과 편안함</td>
                        <td className="py-5 pr-6">부드럽고 매끈한 질감</td>
                        <td className="py-5 pr-6">잔잔하게 오래 머무름</td>
                        <td className="py-5 font-semibold">15%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <footer className="relative py-14 border-t border-[#2b2620]/15 text-center bg-[#2b2620]/5 overflow-hidden">
              {/* Downward reflection effect of the preceding section background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                  style={{ 
                    backgroundImage: `url(${content.productsBgImage})`,
                    transform: "scaleY(-1)",
                    opacity: 0.15,
                    filter: "blur(4px) brightness(1.05)"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f4efe6]/80 to-[#f4efe6]" />
              </div>
              <p className="relative z-10 font-garamond italic text-[13px] text-[#8a8272]">© 사임 (師任) — Bloom Your Creation</p>
            </footer>
          </motion.main>
        )}

        {activeTab === "team" && (
          <motion.main
            key="team"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 pt-20"
          >
            <section className="relative py-24 md:py-32">
              <SectionBackground imageUrl={content.teamBgImage} opacity={content.teamBgOpacity} />
              <div className="max-w-5xl mx-auto px-6 md:px-10 z-10 relative">
                <div className="flex flex-col items-center text-center mb-16">
                  {content.teamCategory && (
                    <span className="block text-[11px] tracking-label uppercase text-[#6b2737] font-garamond mb-6 font-semibold">
                      {content.teamCategory}
                    </span>
                  )}
                  <h2 
                    style={{ fontSize: content.teamTitleSize ? `clamp(${Math.round(content.teamTitleSize * 0.7)}px, 4vw, ${content.teamTitleSize}px)` : undefined }}
                    className="font-serif-kr font-normal leading-snug text-[#2b2620] mb-4 whitespace-pre-line"
                  >
                    {content.teamTitle}
                  </h2>
                  <p 
                    style={{ fontSize: content.teamDescSize ? `clamp(${Math.round(content.teamDescSize * 0.85)}px, 1.8vw, ${content.teamDescSize}px)` : undefined }}
                    className="font-serif-kr text-[#5c564c] max-w-xl leading-relaxed whitespace-pre-line"
                  >
                    {content.teamDesc}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {/* Member 1 */}
                  <div className="group flex flex-col p-6 rounded-sm border border-[#2b2620]/15 bg-white shadow-sm hover:border-[#a6813c] transition-all duration-500">
                    <span className="text-[10px] tracking-widest uppercase text-[#a6813c] font-garamond mb-2">{content.member1Role}</span>
                    <h4 className="font-serif-kr text-[18px] text-[#2b2620] mb-3 font-semibold">{content.member1Name}</h4>
                    <p className="font-serif-kr text-[13.5px] leading-relaxed text-[#5c564c] whitespace-pre-line">{content.member1Desc}</p>
                  </div>

                  {/* Member 2 */}
                  <div className="group flex flex-col p-6 rounded-sm border border-[#2b2620]/15 bg-white shadow-sm hover:border-[#a6813c] transition-all duration-500">
                    <span className="text-[10px] tracking-widest uppercase text-[#a6813c] font-garamond mb-2">{content.member2Role}</span>
                    <h4 className="font-serif-kr text-[18px] text-[#2b2620] mb-3 font-semibold">{content.member2Name}</h4>
                    <p className="font-serif-kr text-[13.5px] leading-relaxed text-[#5c564c] whitespace-pre-line">{content.member2Desc}</p>
                  </div>

                  {/* Member 3 */}
                  <div className="group flex flex-col p-6 rounded-sm border border-[#2b2620]/15 bg-white shadow-sm hover:border-[#a6813c] transition-all duration-500">
                    <span className="text-[10px] tracking-widest uppercase text-[#a6813c] font-garamond mb-2">{content.member3Role}</span>
                    <h4 className="font-serif-kr text-[18px] text-[#2b2620] mb-3 font-semibold">{content.member3Name}</h4>
                    <p className="font-serif-kr text-[13.5px] leading-relaxed text-[#5c564c] whitespace-pre-line">{content.member3Desc}</p>
                  </div>

                  {/* Member 4 */}
                  <div className="group flex flex-col p-6 rounded-sm border border-[#2b2620]/15 bg-white shadow-sm hover:border-[#a6813c] transition-all duration-500">
                    <span className="text-[10px] tracking-widest uppercase text-[#a6813c] font-garamond mb-2">{content.member4Role}</span>
                    <h4 className="font-serif-kr text-[18px] text-[#2b2620] mb-3 font-semibold">{content.member4Name}</h4>
                    <p className="font-serif-kr text-[13.5px] leading-relaxed text-[#5c564c] whitespace-pre-line">{content.member4Desc}</p>
                  </div>
                </div>
              </div>
            </section>

            <footer className="relative py-14 border-t border-[#2b2620]/15 text-center bg-[#2b2620]/5 overflow-hidden">
              {/* Downward reflection effect of the preceding section background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                  style={{ 
                    backgroundImage: `url(${content.teamBgImage})`,
                    transform: "scaleY(-1)",
                    opacity: 0.15,
                    filter: "blur(4px) brightness(1.05)"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f4efe6]/80 to-[#f4efe6]" />
              </div>
              <p className="relative z-10 font-garamond italic text-[13px] text-[#8a8272]">© 사임 (師任) — Bloom Your Creation</p>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/* ============ SIDEBAR CUSTOMIZER PANEL ============ */}
      {/* ============================================================ */}
      <AnimatePresence>
        {isCustomizerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCustomizerOpen(false)}
              className="fixed inset-0 bg-[#2b2620] z-50 cursor-pointer"
            />

            {/* Panel Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#f4efe6] border-l border-[#2b2620]/15 shadow-2xl z-50 flex flex-col font-serif-kr"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#2b2620]/15 flex items-center justify-between bg-[#ebdcb9]/40">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-[#a6813c]" />
                  <h3 className="text-lg font-medium text-[#2b2620]">사임 브랜드 커스텀</h3>
                </div>
                <button
                  onClick={() => setIsCustomizerOpen(false)}
                  className="p-1.5 rounded-full hover:bg-[#2b2620]/10 text-[#2b2620] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Fields */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-none">
                
                {/* Intro Tip */}
                <p className="text-[13px] text-[#5c564c] bg-[#faf6ee] p-3 rounded border border-[#2b2620]/5 leading-relaxed font-sans font-light">
                  💡 각 입력창의 텍스트를 수정하면 페이지에 실시간으로 반영됩니다. 수정 후 하단의 <b>'문구 저장'</b> 버튼을 클릭하여 변경 사항을 브라우저에 저장하세요.
                </p>

                {/* --- Section Accordions --- */}
                
                {/* 0-1. Intro Cover Settings */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "intro" ? "" : "intro")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span className="flex items-center gap-1.5 text-[#a6813c] font-semibold">
                      <Edit3 className="w-4 h-4" />
                      <span>인트로 페이지 설정 (Intro Cover)</span>
                    </span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "intro" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "intro" && (
                    <div className="p-4 space-y-4 text-xs font-sans font-light">
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">인트로 브랜드 슬로건 (Intro Text)</label>
                        <textarea 
                          rows={3}
                          value={content.introText} 
                          onChange={(e) => handleUpdateField("introText", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr leading-relaxed"
                          placeholder="프리미엄 헤리티지 주류 브랜드 사임 師任"
                        />
                        <p className="text-[10px] text-[#8a8272] mt-0.5 leading-relaxed">
                          인트로 페이지 중앙 로고 하단에 표시되는 텍스트입니다. 개행이 지원됩니다.
                        </p>
                      </div>

                      {/* Font Size Adjustment for Intro Slogan */}
                      <div className="space-y-1.5 pt-3 border-t border-[#2b2620]/10">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">텍스트 크기 (Font Size)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.introTextSize || 15}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="10" 
                            max="32" 
                            step="1"
                            value={content.introTextSize || 15} 
                            onChange={(e) => handleUpdateField("introTextSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <div className="flex gap-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateField("introTextSize", Math.max(10, (content.introTextSize || 15) - 1))}
                              className="px-2 py-1 bg-[#ebdcb9]/20 hover:bg-[#ebdcb9]/40 border border-[#2b2620]/10 rounded text-[10px] font-mono text-[#2b2620] cursor-pointer"
                            >
                              -1
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateField("introTextSize", Math.min(32, (content.introTextSize || 15) + 1))}
                              className="px-2 py-1 bg-[#ebdcb9]/20 hover:bg-[#ebdcb9]/40 border border-[#2b2620]/10 rounded text-[10px] font-mono text-[#2b2620] cursor-pointer"
                            >
                              +1
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateField("introTextSize", 15)}
                              className="px-1.5 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px] font-sans text-[#2b2620] cursor-pointer"
                              title="기본값으로 초기화"
                            >
                              기본
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 0. Background Image Settings */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "background" ? "" : "background")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span className="flex items-center gap-1.5 text-[#a6813c] font-semibold">
                      <ImageIcon className="w-4 h-4" />
                      <span>섹션별 배경 이미지 설정 (Section Backgrounds)</span>
                    </span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "background" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "background" && (
                    <div className="p-4 space-y-5 text-xs font-sans font-light">
                      
                      {/* Section Picker inside Background Control */}
                      <div className="bg-[#2b2620]/5 p-2.5 rounded border border-[#2b2620]/10">
                        <span className="block text-[#6b2737] font-semibold mb-2 font-serif-kr text-[12px]">설정할 섹션을 선택해 주세요:</span>
                        <div className="grid grid-cols-2 gap-1.5">
                          {[
                            { id: "hero", label: "메인 히어로", img: "heroBgImage", op: "heroBgOpacity" },
                            { id: "story", label: "브랜드 스토리", img: "storyBgImage", op: "storyBgOpacity" },
                            { id: "identity", label: "브랜드 철학", img: "identityBgImage", op: "identityBgOpacity" },
                            { id: "film", label: "브랜드 필름", img: "filmBgImage", op: "filmBgOpacity" },
                            { id: "products", label: "제품 라인업", img: "productsBgImage", op: "productsBgOpacity" },
                            { id: "team", label: "팀원 소개", img: "teamBgImage", op: "teamBgOpacity" }
                          ].map((sec) => (
                            <button
                              key={sec.id}
                              type="button"
                              onClick={() => setSelectedBgSection(sec.id)}
                              className={`px-2 py-2 rounded text-center font-serif-kr transition-all text-[11px] cursor-pointer ${
                                selectedBgSection === sec.id
                                  ? "bg-[#6b2737] text-[#f4efe6] shadow-sm font-semibold"
                                  : "bg-[#f4efe6] hover:bg-[#ebdcb9]/20 text-[#2b2620] border border-[#2b2620]/10"
                              }`}
                            >
                              {sec.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {(() => {
                        // Section-specific configuration map
                        const configs: Record<string, { 
                          label: string; 
                          imgKey: keyof EditableContent; 
                          opKey: keyof EditableContent;
                          presets: { name: string; url: string; }[]
                        }> = {
                          hero: { 
                            label: "메인 히어로 배경", 
                            imgKey: "heroBgImage", 
                            opKey: "heroBgOpacity",
                            presets: [
                              { name: "안개 낀 수묵 산수", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80" },
                              { name: "포도밭의 석양", url: "https://images.unsplash.com/photo-1504275107627-0c2ba7a43dba?auto=format&fit=crop&w=1920&q=80" },
                              { name: "세밀한 대나무 숲", url: "https://images.unsplash.com/photo-1505245208761-ba872912fac0?auto=format&fit=crop&w=1920&q=80" },
                              { name: "정갈한 수묵화 붓터치", url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1920&q=80" }
                            ]
                          },
                          story: { 
                            label: "브랜드 스토리 배경", 
                            imgKey: "storyBgImage", 
                            opKey: "storyBgOpacity",
                            presets: [
                              { name: "은은한 고서 한지 텍스처", url: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1920&q=80" },
                              { name: "차분하게 번진 먹 흔적", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1920&q=80" },
                              { name: "담백한 종이 텍스처", url: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1920&q=80" }
                            ]
                          },
                          identity: { 
                            label: "브랜드 철학 배경", 
                            imgKey: "identityBgImage", 
                            opKey: "identityBgOpacity",
                            presets: [
                              { name: "조용한 물결의 무늬", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80" },
                              { name: "결이 살아있는 목재 장판", url: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1920&q=80" },
                              { name: "정갈한 삼베 텍스처", url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1920&q=80" }
                            ]
                          },
                          film: { 
                            label: "브랜드 필름 배경", 
                            imgKey: "filmBgImage", 
                            opKey: "filmBgOpacity",
                            presets: [
                              { name: "어둠 속 고요한 그림자", url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1920&q=80" },
                              { name: "밤하늘의 은은한 달빛", url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1920&q=80" },
                              { name: "먹색 모노크롬 질감", url: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1920&q=80" }
                            ]
                          },
                          products: { 
                            label: "제품 라인업 배경", 
                            imgKey: "productsBgImage", 
                            opKey: "productsBgOpacity",
                            presets: [
                              { name: "자연을 담은 고운 꽃잎", url: "https://images.unsplash.com/photo-1508215885820-4585e56135c8?auto=format&fit=crop&w=1920&q=80" },
                              { name: "싱그러운 녹음의 정원", url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1920&q=80" },
                              { name: "전통 한옥의 부드러운 창살광", url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80" }
                            ]
                          },
                          team: { 
                            label: "팀원 소개 배경", 
                            imgKey: "teamBgImage", 
                            opKey: "teamBgOpacity",
                            presets: [
                              { name: "평화롭고 아늑한 숲길", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1920&q=80" },
                              { name: "고요한 찻잔과 나무결", url: "https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=1920&q=80" },
                              { name: "정적인 돌과 모래 텍스처", url: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1920&q=80" }
                            ]
                          }
                        };

                        const activeConfig = configs[selectedBgSection] || configs.hero;
                        const currentImg = content[activeConfig.imgKey] as string;
                        const currentOp = content[activeConfig.opKey] as number;

                        return (
                          <div key={selectedBgSection} className="space-y-4 pt-2 border-t border-[#2b2620]/10">
                            <span className="block font-serif-kr font-semibold text-[#a6813c] text-sm">
                              ✨ {activeConfig.label} 편집 중
                            </span>

                            {/* Image Opacity Range Control */}
                            <div className="space-y-1.5">
                              <div className="flex justify-between items-center">
                                <label className="block text-[#a6813c] font-semibold">배경 투명도 (Opacity)</label>
                                <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                                  {Math.round(currentOp * 100)}%
                                </span>
                              </div>
                              <input 
                                type="range" 
                                min="0" 
                                max="1" 
                                step="0.01"
                                value={currentOp} 
                                onChange={(e) => handleUpdateField(activeConfig.opKey, parseFloat(e.target.value))}
                                className="w-full accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                              />
                            </div>

                            {/* Background Image Uploader */}
                            <BackgroundUploader
                              currentImage={currentImg}
                              onImageChange={(url) => handleUpdateField(activeConfig.imgKey, url)}
                              presetImages={activeConfig.presets}
                            />

                            {/* Remove Background Button */}
                            <div className="pt-1">
                              <button
                                type="button"
                                onClick={() => handleUpdateField(activeConfig.imgKey, "")}
                                className="w-full py-1.5 border border-[#6b2737]/30 text-[#6b2737] rounded hover:bg-[#6b2737]/5 transition-colors text-xs font-semibold cursor-pointer"
                              >
                                현재 섹션의 배경 이미지 비우기 (지우기)
                              </button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>

                {/* 0-2. Typography Settings */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "typography" ? "" : "typography")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span className="flex items-center gap-1.5 text-[#a6813c] font-semibold">
                      <Type className="w-4 h-4" />
                      <span>폰트 크기 조절 (Font Sizes)</span>
                    </span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "typography" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "typography" && (
                    <div className="p-4 space-y-5 text-xs font-sans font-light">
                      <p className="text-[11px] text-[#8a8272] leading-relaxed">
                        각 요소들의 글꼴 크기를 슬라이더로 손쉽게 조절할 수 있으며, 모바일 등 반응형 레이아웃에서도 자동으로 비율에 맞추어 유연하게 스케일링됩니다.
                      </p>

                      {/* Hero Title Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">메인 히어로 타이틀 크기 (Hero Title)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.heroTitleSize || 44}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="24" 
                            max="64" 
                            step="1"
                            value={content.heroTitleSize || 44} 
                            onChange={(e) => handleUpdateField("heroTitleSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("heroTitleSize", 44)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Hero Tagline Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">메인 히어로 태그라인 크기 (Hero Tagline)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.heroTaglineSize || 20}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="14" 
                            max="32" 
                            step="1"
                            value={content.heroTaglineSize || 20} 
                            onChange={(e) => handleUpdateField("heroTaglineSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("heroTaglineSize", 20)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Story Title Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">브랜드 스토리 제목 크기 (Story Title)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.storyTitleSize || 38}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="20" 
                            max="56" 
                            step="1"
                            value={content.storyTitleSize || 38} 
                            onChange={(e) => handleUpdateField("storyTitleSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("storyTitleSize", 38)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Story Paragraph 1 Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">스토리 단락 1 크기 (Paragraph 1)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.storyP1Size || 19}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="12" 
                            max="28" 
                            step="1"
                            value={content.storyP1Size || 19} 
                            onChange={(e) => handleUpdateField("storyP1Size", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("storyP1Size", 19)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Story Paragraph 2 Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">스토리 단락 2 크기 (Paragraph 2)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.storyP2Size || 19}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="12" 
                            max="28" 
                            step="1"
                            value={content.storyP2Size || 19} 
                            onChange={(e) => handleUpdateField("storyP2Size", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("storyP2Size", 19)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Story Quote Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">스토리 인용구 크기 (Story Quote)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.storyQuoteSize || 20}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="14" 
                            max="36" 
                            step="1"
                            value={content.storyQuoteSize || 20} 
                            onChange={(e) => handleUpdateField("storyQuoteSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("storyQuoteSize", 20)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Products Title Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">제품 라인업 제목 크기 (Products Title)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.productsTitleSize || 40}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="20" 
                            max="60" 
                            step="1"
                            value={content.productsTitleSize || 40} 
                            onChange={(e) => handleUpdateField("productsTitleSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("productsTitleSize", 40)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Products Description Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">제품 라인업 설명 크기 (Products Desc)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.productsDescSize || 17}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="12" 
                            max="28" 
                            step="1"
                            value={content.productsDescSize || 17} 
                            onChange={(e) => handleUpdateField("productsDescSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("productsDescSize", 17)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Identity Title Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">브랜드 아이덴티티 제목 크기 (Identity Title)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.identityTitleSize || 30}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="16" 
                            max="50" 
                            step="1"
                            value={content.identityTitleSize || 30} 
                            onChange={(e) => handleUpdateField("identityTitleSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("identityTitleSize", 30)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Identity Description Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">브랜드 아이덴티티 설명 크기 (Identity Desc)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.identityDescSize || 17}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="12" 
                            max="28" 
                            step="1"
                            value={content.identityDescSize || 17} 
                            onChange={(e) => handleUpdateField("identityDescSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("identityDescSize", 17)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Film Title Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">브랜드 필름 제목 크기 (Film Title)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.filmTitleSize || 30}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="16" 
                            max="50" 
                            step="1"
                            value={content.filmTitleSize || 30} 
                            onChange={(e) => handleUpdateField("filmTitleSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("filmTitleSize", 30)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Film Description Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">브랜드 필름 설명 크기 (Film Desc)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.filmDescSize || 17}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="12" 
                            max="28" 
                            step="1"
                            value={content.filmDescSize || 17} 
                            onChange={(e) => handleUpdateField("filmDescSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("filmDescSize", 17)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Team Title Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">창조가(Team) 제목 크기 (Team Title)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.teamTitleSize || 40}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="20" 
                            max="60" 
                            step="1"
                            value={content.teamTitleSize || 40} 
                            onChange={(e) => handleUpdateField("teamTitleSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("teamTitleSize", 40)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>

                      {/* Team Description Size */}
                      <div className="space-y-1.5 border-t border-[#2b2620]/5 pt-3 pb-2">
                        <div className="flex justify-between items-center">
                          <label className="block text-[#a6813c] font-semibold">창조가(Team) 설명 크기 (Team Desc)</label>
                          <span className="font-mono text-xs bg-[#2b2620]/5 px-1.5 py-0.5 rounded text-[#2b2620]">
                            {content.teamDescSize || 16}px
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <input 
                            type="range" 
                            min="12" 
                            max="28" 
                            step="1"
                            value={content.teamDescSize || 16} 
                            onChange={(e) => handleUpdateField("teamDescSize", parseInt(e.target.value))}
                            className="flex-1 accent-[#a6813c] cursor-pointer bg-[#2b2620]/10 h-1.5 rounded-lg appearance-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateField("teamDescSize", 16)}
                            className="px-2 py-1 bg-[#2b2620]/5 hover:bg-[#2b2620]/10 border border-[#2b2620]/10 rounded text-[10px]"
                          >
                            기본
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 1. Hero */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "hero" ? "" : "hero")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span>1. 메인 히로 (Hero Section)</span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "hero" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "hero" && (
                    <div className="p-4 space-y-4 text-xs font-sans font-light">
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">상단 영문 슬로건 (Subtitle)</label>
                        <input 
                          type="text" 
                          value={content.heroSubtitle} 
                          onChange={(e) => handleUpdateField("heroSubtitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-garamond italic"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">메인 타이틀 (Hero Title)</label>
                        <textarea 
                          rows={2}
                          value={content.heroTitle} 
                          onChange={(e) => handleUpdateField("heroTitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">태그라인 (Tagline)</label>
                        <input 
                          type="text" 
                          value={content.heroTagline} 
                          onChange={(e) => handleUpdateField("heroTagline", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Brand Story */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "story" ? "" : "story")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span>2. 브랜드 스토리 (Brand Story)</span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "story" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "story" && (
                    <div className="p-4 space-y-4 text-xs font-sans font-light">
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">소제목 / 카테고리 (Optional Tag)</label>
                        <input 
                          type="text" 
                          placeholder="비워두면 숨김 (예: Brand Story)"
                          value={content.storyCategory} 
                          onChange={(e) => handleUpdateField("storyCategory", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">스토리 제목 (Title)</label>
                        <textarea 
                          rows={2}
                          value={content.storyTitle} 
                          onChange={(e) => handleUpdateField("storyTitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">스토리 단락 1 (Paragraph 1)</label>
                        <textarea 
                          rows={4}
                          value={content.storyP1} 
                          onChange={(e) => handleUpdateField("storyP1", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">스토리 단락 2 (Paragraph 2)</label>
                        <textarea 
                          rows={4}
                          value={content.storyP2} 
                          onChange={(e) => handleUpdateField("storyP2", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">인용구 (Quote)</label>
                        <textarea 
                          rows={2}
                          value={content.storyQuote} 
                          onChange={(e) => handleUpdateField("storyQuote", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] italic font-serif-kr"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Identity */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "identity" ? "" : "identity")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span>3. 브랜드 철학 (Identity)</span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "identity" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "identity" && (
                    <div className="p-4 space-y-4 text-xs font-sans font-light">
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">소제목 / 카테고리 (Optional Tag)</label>
                        <input 
                          type="text" 
                          placeholder="비워두면 숨김 (예: Identity)"
                          value={content.identityCategory} 
                          onChange={(e) => handleUpdateField("identityCategory", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">아이덴티티 제목 (Title)</label>
                        <textarea 
                          rows={2}
                          value={content.identityTitle} 
                          onChange={(e) => handleUpdateField("identityTitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">설명글 1 (Description 1)</label>
                        <textarea 
                          rows={3}
                          value={content.identityP1} 
                          onChange={(e) => handleUpdateField("identityP1", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">설명글 2 (Description 2)</label>
                        <textarea 
                          rows={2}
                          value={content.identityP2} 
                          onChange={(e) => handleUpdateField("identityP2", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 4. Brand Film */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "film" ? "" : "film")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span>4. 브랜드 필름 (Brand Film)</span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "film" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "film" && (
                    <div className="p-4 space-y-4 text-xs font-sans font-light">
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">소제목 / 카테고리 (Optional Tag)</label>
                        <input 
                          type="text" 
                          placeholder="비워두면 숨김 (예: Brand Film)"
                          value={content.filmCategory} 
                          onChange={(e) => handleUpdateField("filmCategory", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">필름 제목 (Film Title)</label>
                        <input 
                          type="text" 
                          value={content.filmTitle} 
                          onChange={(e) => handleUpdateField("filmTitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">필름 설명 (Film Description)</label>
                        <textarea 
                          rows={4}
                          value={content.filmDesc} 
                          onChange={(e) => handleUpdateField("filmDesc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">필름 레이블 (Film Label)</label>
                        <input 
                          type="text" 
                          value={content.filmLabel} 
                          onChange={(e) => handleUpdateField("filmLabel", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-garamond italic"
                        />
                      </div>
                      <div className="space-y-2 pt-2 border-t border-[#2b2620]/10">
                        <label className="block text-[#6b2737] font-semibold">브랜드 필름 영상 업로드 및 설정</label>
                        <VideoUploader 
                          currentVideo={content.filmVideo}
                          onVideoChange={(url) => handleUpdateField("filmVideo", url)}
                          presetVideos={PRESET_VIDEOS}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 5. Products Showcase */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "products" ? "" : "products")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span>5. 제품 라인업 (Products & Note)</span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "products" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "products" && (
                    <div className="p-4 space-y-4 text-xs font-sans font-light">
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">소제목 / 카테고리 (Optional Tag)</label>
                        <input 
                          type="text" 
                          placeholder="비워두면 숨김 (예: Product Lineup)"
                          value={content.productsCategory} 
                          onChange={(e) => handleUpdateField("productsCategory", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">제품군 페이지 타이틀</label>
                        <textarea 
                          rows={2}
                          value={content.productsTitle} 
                          onChange={(e) => handleUpdateField("productsTitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">제품군 페이지 설명</label>
                        <textarea 
                          rows={2}
                          value={content.productsDesc} 
                          onChange={(e) => handleUpdateField("productsDesc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="h-px bg-[#2b2620]/10 my-4" />
                      
                      {/* Product 1 */}
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">1. 묵포도도 제품명</label>
                        <input 
                          type="text" 
                          value={content.prod1Title} 
                          onChange={(e) => handleUpdateField("prod1Title", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">1. 묵포도도 제품설명</label>
                        <textarea 
                          rows={3}
                          value={content.prod1Desc} 
                          onChange={(e) => handleUpdateField("prod1Desc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">1. 묵포도도 이미지 URL</label>
                        <input 
                          type="text" 
                          value={content.prod1Image} 
                          onChange={(e) => handleUpdateField("prod1Image", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620]"
                        />
                      </div>
                      <div className="h-px bg-[#2b2620]/5 my-2" />

                      {/* Product 2 */}
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">2. 수박 제품명</label>
                        <input 
                          type="text" 
                          value={content.prod2Title} 
                          onChange={(e) => handleUpdateField("prod2Title", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">2. 수박 제품설명</label>
                        <textarea 
                          rows={3}
                          value={content.prod2Desc} 
                          onChange={(e) => handleUpdateField("prod2Desc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">2. 수박 이미지 URL</label>
                        <input 
                          type="text" 
                          value={content.prod2Image} 
                          onChange={(e) => handleUpdateField("prod2Image", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620]"
                        />
                      </div>
                      <div className="h-px bg-[#2b2620]/5 my-2" />

                      {/* Product 3 */}
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">3. 봉선화 제품명</label>
                        <input 
                          type="text" 
                          value={content.prod3Title} 
                          onChange={(e) => handleUpdateField("prod3Title", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">3. 봉선화 제품설명</label>
                        <textarea 
                          rows={3}
                          value={content.prod3Desc} 
                          onChange={(e) => handleUpdateField("prod3Desc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">3. 봉선화 이미지 URL</label>
                        <input 
                          type="text" 
                          value={content.prod3Image} 
                          onChange={(e) => handleUpdateField("prod3Image", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620]"
                        />
                      </div>
                      <div className="h-px bg-[#2b2620]/5 my-2" />

                      {/* Product 4 */}
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">4. 가지 제품명</label>
                        <input 
                          type="text" 
                          value={content.prod4Title} 
                          onChange={(e) => handleUpdateField("prod4Title", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">4. 가지 제품설명</label>
                        <textarea 
                          rows={3}
                          value={content.prod4Desc} 
                          onChange={(e) => handleUpdateField("prod4Desc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#6b2737] font-semibold">4. 가지 이미지 URL</label>
                        <input 
                          type="text" 
                          value={content.prod4Image} 
                          onChange={(e) => handleUpdateField("prod4Image", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620]"
                        />
                      </div>
                      <div className="h-px bg-[#2b2620]/10 my-4" />

                      {/* Taste Table Section */}
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">테이스트 테이블 제목</label>
                        <input 
                          type="text" 
                          value={content.tableTitle} 
                          onChange={(e) => handleUpdateField("tableTitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">테이스트 테이블 설명</label>
                        <textarea 
                          rows={2}
                          value={content.tableDesc} 
                          onChange={(e) => handleUpdateField("tableDesc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* 6. Team Members */}
                <div className="border border-[#2b2620]/10 rounded bg-[#faf6ee] overflow-hidden">
                  <button 
                    onClick={() => setActiveSection(activeSection === "team" ? "" : "team")}
                    className="w-full px-4 py-3 text-left font-medium text-[15px] bg-[#ebdcb9]/10 hover:bg-[#ebdcb9]/20 flex justify-between items-center transition-colors"
                  >
                    <span>6. 팀원 소개 (Team Members)</span>
                    <span className="text-xs text-[#8a8272]">{activeSection === "team" ? "접기" : "펼치기"}</span>
                  </button>
                  {activeSection === "team" && (
                    <div className="p-4 space-y-5 text-xs font-sans font-light">
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">소제목 / 카테고리 (Optional Tag)</label>
                        <input 
                          type="text" 
                          placeholder="비워두면 숨김 (예: Our Team)"
                          value={content.teamCategory} 
                          onChange={(e) => handleUpdateField("teamCategory", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">팀원 소개 타이틀</label>
                        <input 
                          type="text" 
                          value={content.teamTitle} 
                          onChange={(e) => handleUpdateField("teamTitle", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] font-serif-kr"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[#a6813c] font-semibold">팀원 소개 설명</label>
                        <textarea 
                          rows={2}
                          value={content.teamDesc} 
                          onChange={(e) => handleUpdateField("teamDesc", e.target.value)}
                          className="w-full px-3 py-2 border border-[#2b2620]/15 rounded bg-[#f4efe6] focus:outline-none focus:border-[#a6813c] text-sm text-[#2b2620] leading-relaxed font-serif-kr"
                        />
                      </div>
                      
                      {/* Members list */}
                      {[1, 2, 3, 4].map((num) => {
                        const nameKey = `member${num}Name` as keyof EditableContent;
                        const roleKey = `member${num}Role` as keyof EditableContent;
                        const descKey = `member${num}Desc` as keyof EditableContent;
                        const imgKey = `member${num}Image` as keyof EditableContent;
                        
                        return (
                          <div key={num} className="p-3 border border-[#2b2620]/10 rounded bg-[#f4efe6]/40 space-y-3">
                            <span className="block font-serif-kr font-medium text-[#6b2737] text-xs">팀원 {num}</span>
                            
                            <div className="space-y-1">
                              <label className="block text-[#a6813c] font-medium">이름 (Name)</label>
                              <input 
                                type="text"
                                value={content[nameKey] as string}
                                onChange={(e) => handleUpdateField(nameKey, e.target.value)}
                                className="w-full px-2 py-1 border border-[#2b2620]/15 rounded bg-[#faf6ee] focus:outline-none text-xs text-[#2b2620]"
                              />
                            </div>
                            
                            <div className="space-y-1">
                              <label className="block text-[#a6813c] font-medium">역할 (Role)</label>
                              <input 
                                type="text"
                                value={content[roleKey] as string}
                                onChange={(e) => handleUpdateField(roleKey, e.target.value)}
                                className="w-full px-2 py-1 border border-[#2b2620]/15 rounded bg-[#faf6ee] focus:outline-none text-xs text-[#2b2620]"
                              />
                            </div>
                            
                            <div className="space-y-1">
                              <label className="block text-[#a6813c] font-medium">소개글 (Description)</label>
                              <textarea 
                                rows={2}
                                value={content[descKey] as string}
                                onChange={(e) => handleUpdateField(descKey, e.target.value)}
                                className="w-full px-2 py-1 border border-[#2b2620]/15 rounded bg-[#faf6ee] focus:outline-none text-xs text-[#2b2620]"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-6 border-t border-[#2b2620]/15 bg-[#faf6ee] flex flex-col gap-3">
                <div className="flex gap-3">
                  <button
                    onClick={handleReset}
                    className="flex-1 flex items-center justify-center gap-1.5 py-3 border border-[#2b2620]/30 rounded text-[#2b2620] hover:bg-[#2b2620]/5 transition-colors font-serif-kr text-sm active:scale-95"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>전체 초기화</span>
                  </button>

                  <button
                    onClick={handleSave}
                    className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-[#a6813c] hover:bg-[#c9a765] rounded text-[#f4efe6] transition-colors font-serif-kr text-sm shadow-md active:scale-95"
                  >
                    <Check className="w-4 h-4" />
                    <span>문구 저장</span>
                  </button>
                </div>

                <AnimatePresence>
                  {saveSuccess && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-center text-xs text-green-700 font-sans font-light bg-green-50 py-1.5 rounded border border-green-200"
                    >
                      ✓ 성공적으로 변경 사항이 저장되었습니다.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
