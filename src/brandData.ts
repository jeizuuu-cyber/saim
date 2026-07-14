import { WineProduct, StorySection, QuizQuestion } from "./types";

export const wines: WineProduct[] = [
  {
    id: "seolbaek",
    name: "사임 설백 (雪白)",
    englishName: "Saim Seolbaek",
    type: "White",
    vintage: "2024 Vintage",
    tagline: "겨울 눈처럼 맑고 깨끗한 백자의 미학",
    description: "눈 덮인 한국 정원의 아침 풍경처럼 극도로 절제되고 고결한 백색의 미를 담아낸 화이트 와인입니다. 잘 다듬어진 백자 병에서 잔으로 흘러드는 설백은 한 치의 잡미 없이 투명하고 눈부신 빛깔을 자랑합니다.",
    pairing: ["활어회 및 해산물 타르타르", "담백한 두부 요리와 녹두전", "소금으로 간을 한 생선구이"],
    aroma: ["싱그러운 백배 (Korean Pear)", "풋사과 및 은은한 흰 박꽃", "단아한 백합의 잔향", "청량한 미네랄과 이슬"],
    alcohol: "12.5%",
    volume: "750ml",
    price: "78,000원",
    sweetness: 2,
    acidity: 4,
    tannin: 1,
    body: 2,
    imageUrl: "/assets/wine_seolbaek.svg",
    bgGradient: "from-slate-100 to-stone-200",
    accentColor: "border-stone-300 text-stone-700 bg-stone-100",
    textColor: "text-stone-800",
    story: "신사임당의 대표작인 '초충도' 속 들풀에 맺힌 아침 이슬에서 영감을 얻었습니다. 깨끗하고 날카롭지 않은 고귀한 산미가 마시는 이의 마음까지 맑게 정화해 주는 경험을 제공합니다."
  },
  {
    id: "danhong",
    name: "사임 단홍 (丹紅)",
    englishName: "Saim Danhong",
    type: "Red",
    vintage: "2022 Vintage",
    tagline: "붉게 피어나는 진홍빛 예술의 서사",
    description: "한지 위에 내려앉는 붓끝의 강렬하면서도 품격 있는 움직임을 깊은 붉은빛으로 표현한 시그니처 레드 와인입니다. 엄선된 국산 프리미엄 머루와 포도를 블렌딩하여 오크통에서 서서히 익혀내어 차원이 다른 깊이를 자랑합니다.",
    pairing: ["최상급 한우 안심 구이", "달콤 짭조름한 갈비찜", "훈제 오리구이와 버섯 요리"],
    aroma: ["잘 익은 야생 오디와 머루", "깊은 오크향과 젖은 흙", "은은한 솔잎 및 숯불 향", "스파이시한 흑후추"],
    alcohol: "13.8%",
    volume: "750ml",
    price: "95,000원",
    sweetness: 1,
    acidity: 3,
    tannin: 4,
    body: 4,
    imageUrl: "/assets/wine_danhong.svg",
    bgGradient: "from-stone-900 to-red-950",
    accentColor: "border-red-900 text-red-100 bg-red-950/40",
    textColor: "text-red-500",
    story: "신사임당의 깊은 예술적 통찰과 당당한 지성을 단단하고 우아한 골격의 탄닌으로 녹여냈습니다. 오랜 숙성을 통해 완성된 기품 있는 중후함은 한국의 오랜 세월을 닮아 있습니다."
  },
  {
    id: "dammuk",
    name: "사임 담묵 (淡墨)",
    englishName: "Saim Dammuk",
    type: "Amber",
    vintage: "2023 Vintage",
    tagline: "수묵화 속 스며드는 번짐의 고요한 미학",
    description: "먹물이 물과 만나 여백 속에 번지듯이, 자연스러운 조화와 여유를 금빛 앰버(로제) 빛깔로 풀어냈습니다. 천천히 침전하여 걸러낸 깊은 감나무골의 햇살 같은 오렌지 빛과 황금빛이 교차하며 오묘한 신비감을 자아냅니다.",
    pairing: ["전통 수제 약과 및 개성주악", "풍미가 깊은 숙성 치즈", "삼겹살 석쇠구이와 매실 장아찌"],
    aroma: ["달콤한 곶감 및 잘 익은 살구", "야생 아카시아 꿀", "말린 홍차 찻잎의 떫은 맛", "은은한 시나몬과 바닐라"],
    alcohol: "13.0%",
    volume: "750ml",
    price: "85,000원",
    sweetness: 3,
    acidity: 3,
    tannin: 2,
    body: 3,
    imageUrl: "/assets/wine_dammuk.svg",
    bgGradient: "from-amber-50 to-orange-100",
    accentColor: "border-amber-400 text-amber-800 bg-amber-50",
    textColor: "text-amber-800",
    story: "한국 수묵담채화에서 먹의 농담(濃淡) 조절을 통한 공간의 어우러짐을 맛의 균형으로 표현했습니다. 꿀처럼 달콤하게 다가오지만 뒤이어 번지는 세련된 산미와 은은한 탄닌감이 입안을 고요하게 장식합니다."
  }
];

export const brandStories: StorySection[] = [
  {
    id: "mukpodo",
    tabName: "묵포도의 영감",
    title: "신사임당의 묵포도에서 시작된 영감",
    subtitle: "Inspiration from Mukpodo",
    description: "신사임당은 뛰어난 화가이자 시인이었으며, 자연을 바라보는 깊은 시선과 섬세한 표현으로 오늘날까지 많은 사랑을 받고 있습니다.\n\n그녀의 작품 가운데 '묵포도'는 먹의 농담만으로 포도송이의 생명력과 계절의 기운을 담아낸 대표적인 작품으로 평가받습니다. 단순한 형태를 넘어 자연의 풍요와 절제된 아름다움을 동시에 보여주는 이 그림은 오랜 시간 한국 회화의 미학을 상징해 왔습니다.\n\n사임은 이 작품에서 브랜드의 출발점을 찾았습니다.\n잘 익은 포도의 풍요로움, 먹으로 표현한 절제된 아름다움, 그리고 시간이 지나도 변하지 않는 품격.\n\n우리는 신사임당의 묵포도가 품고 있는 미학을 오늘의 감각으로 다시 해석하여 하나의 브랜드를 만들었습니다.\n사임의 포도주는 과거를 재현하는 것이 아니라, 그 정신을 오늘에 이어가는 새로운 표현입니다.\n\n한 병의 포도주에는 자연을 존중하는 마음, 한국적인 아름다움, 그리고 시간이 빚어낸 깊이가 함께 담겨 있습니다.\n사임은 한 점의 그림에서 시작된 영감을 한 잔의 포도주로 이어갑니다.",
    highlightText: "한 점의 그림에서 시작된 영감을 한 잔의 포도주로 이어갑니다.",
    imageUrl: "/assets/story_mukpodo.svg"
  },
  {
    id: "philosophy",
    tabName: "브랜드 철학",
    title: "한 방울의 포도주에 담긴 품격",
    subtitle: "Dignity in Every Single Drop",
    description: "사임은 단순한 술을 만드는 브랜드가 아닙니다. 우리는 한국의 역사와 미학, 그리고 이야기를 오늘의 감각으로 다시 빚어냅니다. 잔을 기울이는 순간 마주하는 것은 술이 아니라, 시간을 건너온 하나의 명장면입니다.",
    highlightText: "시간을 건너온 품격의 가치",
    imageUrl: "/assets/story_philosophy.svg"
  },
  {
    id: "muse",
    tabName: "신사임당 예찬",
    title: "예술가 신사임당에게서 찾은 영감",
    subtitle: "Inspired by Shin Saimdang",
    description: "브랜드의 이름인 '사임'은 조선을 대표하는 예술가이자 교육자였던 신사임당에게서 영감을 받았습니다. 그녀가 예술적 붓으로 묘사한 생명에 대한 애정, 그리고 시대적 절제는 오늘날에도 우리 삶을 윤택하게 만드는 가치입니다.",
    highlightText: "예술성과 기품, 그리고 절제된 아름다움",
    imageUrl: "/assets/story_muse.svg",
    yearText: "1504"
  },
  {
    id: "moderation",
    tabName: "여백과 절제",
    title: "여백과 절제의 아름다움",
    subtitle: "The Aesthetic of Blank Space",
    description: "사임은 화려함보다 여백을, 자극보다 깊이를 선택합니다. 잔잔하지만 오래 기억되는 맛, 단정하면서도 품격 있는 디자인, 시간이 지나도 변하지 않는 가치. 이는 한국 전통 미학이 지닌 절제와 균형, 그리고 자연스러운 아름다움에서 비롯된 브랜드의 정수입니다.",
    highlightText: "자극보다 깊이를, 채움보다 비움을",
    imageUrl: "/assets/story_moderation.svg"
  },
  {
    id: "heritage",
    tabName: "한국의 서사",
    title: "한국의 이야기를 빚다",
    subtitle: "We Brew the Stories of Korea",
    description: "사임의 모든 제품은 하나의 이야기를 중심으로 탄생합니다. 역사 속 한 장면, 전해 내려오는 전통의 미학을 현대적인 디자인과 감각적인 경험으로 풀어내어 한 병의 포도주 안에 완성도 높게 흘려넣었습니다.",
    highlightText: "병의 형태와 색감까지 모든 것은 서사를 위해 설계됩니다.",
    imageUrl: "/assets/story_heritage.svg"
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "당신이 가장 온전히 편안함을 느끼는 분위기는 어떤 모습인가요?",
    englishQuestion: "Which atmosphere brings you the deepest sense of peace?",
    options: [
      {
        text: "새벽 안개가 낮게 가라앉아 맑은 공기가 서늘하게 감도는 고요한 숲속",
        englishText: "A silent, chilly forest blanketed by thin morning mist.",
        score: { white: 3, red: 1, amber: 1 }
      },
      {
        text: "나무 장작 타는 타닥타닥 소리와 함께 묵직한 가죽과 책 향기가 가득한 밤의 서재",
        englishText: "A warm library at night with the scent of woodsmoke and old books.",
        score: { white: 1, red: 3, amber: 1 }
      },
      {
        text: "노을 지는 햇살이 마루 틈 사이로 아련하게 비치며 바람이 수묵처럼 번지는 대청마루",
        englishText: "A hanok wood porch lit by amber rays of the setting sun.",
        score: { white: 1, red: 1, amber: 3 }
      }
    ]
  },
  {
    id: 2,
    question: "술잔에 첫 한 방울을 채울 때, 어떤 첫 향이 마음을 사로잡기를 원하시나요?",
    englishQuestion: "As the first drop fills the glass, what aroma should captivate you first?",
    options: [
      {
        text: "코끝을 가볍게 깨워주는 싱그럽고 청명한 과실과 은은한 야생 꽃향기",
        englishText: "A bright, refreshing scent of wild white flowers and crisp pears.",
        score: { white: 3, red: 1, amber: 1 }
      },
      {
        text: "시간의 두께가 담긴 그윽한 나무 향과 대지를 품은 묵직하고 깊은 오디의 정취",
        englishText: "A dense, complex aroma of aged oak, wild berries, and forest soil.",
        score: { white: 1, red: 3, amber: 1 }
      },
      {
        text: "마음 한편을 달콤하게 감싸주는 농익은 홍시와 아카시아 꿀의 잔잔하고 따뜻한 온기",
        englishText: "A warm, mellow sweetness of ripe persimmon and wild honey.",
        score: { white: 1, red: 1, amber: 3 }
      }
    ]
  },
  {
    id: 3,
    question: "한 모금 넘겼을 때, 혀끝에서 목넘김까지 당신이 기대하는 맛의 질감은 무엇인가요?",
    englishQuestion: "When you take a sip, what texture and taste structure do you prefer?",
    options: [
      {
        text: "달지 않고 깨끗하게 떨어지며 입안을 환하게 밝혀주는 세련된 청량감과 산미",
        englishText: "Crisp and dry, with a brilliant acidity that cleanses the palate.",
        score: { white: 3, red: 1, amber: 2 }
      },
      {
        text: "묵직하고 농밀하게 입안을 감싸 안고 오랜 여운을 주는 깊고 단단한 바디감",
        englishText: "Bold, rich, and velvety with structural tannins that linger deeply.",
        score: { white: 1, red: 3, amber: 1 }
      },
      {
        text: "부드럽고 기분 좋은 천연의 단맛과 은은한 잔탄닌이 정교하게 조화를 이루는 균형감",
        englishText: "A perfect harmony of natural honeyed sweetness with a gentle, silky tannin.",
        score: { white: 2, red: 1, amber: 3 }
      }
    ]
  }
];
