export interface WineProduct {
  id: string;
  name: string; // e.g., "사임 설백"
  englishName: string; // e.g., "Saim Seolbaek"
  type: "White" | "Red" | "Amber";
  vintage: string; // e.g., "2024 Vintage"
  tagline: string; // e.g., "겨울 눈처럼 맑고 깨끗한 백자의 미학"
  description: string; // Detailed story about the wine
  pairing: string[]; // Food pairing recommendations
  aroma: string[]; // key aroma notes
  alcohol: string; // e.g., "12.5%"
  volume: string; // e.g., "750ml"
  price: string; // e.g., "85,000 KRW"
  // Tasting notes out of 5
  sweetness: number;
  acidity: number;
  tannin: number;
  body: number;
  // Visual assets
  imageUrl: string;
  bgGradient: string;
  accentColor: string;
  textColor: string;
  story: string; // Traditional connection / historical inspiration
}

export interface StorySection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlightText: string;
  imageUrl: string;
  yearText?: string;
  tabName?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  englishQuestion: string;
  options: QuizOption[];
}

export interface QuizOption {
  text: string;
  englishText: string;
  score: {
    white: number;
    red: number;
    amber: number;
  };
}
