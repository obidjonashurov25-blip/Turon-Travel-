export interface Tour {
  id: string;
  name: string;
  name_ru?: string;
  destination: string;
  destination_ru?: string;
  duration: string; // e.g. "5 kun / 4 kecha"
  duration_ru?: string;
  price: number; // in USD
  rating: number; // e.g., 4.9
  reviewsCount: number;
  category: "tarixiy" | "tabiat" | "plyaj" | "ekstremal" | "premium";
  tourType?: "oilaviy" | "korporativ" | "ikkisi_ham";
  description: string;
  description_ru?: string;
  image: string;
  features: string[]; // Key selling points
  features_ru?: string[];
  itinerary: { day: number; title: string; description: string; title_ru?: string; description_ru?: string }[];
  included: string[];
  included_ru?: string[];
  excluded: string[];
  excluded_ru?: string[];
  gallery: string[];
}

export interface Inquiry {
  id: string;
  tourId?: string;
  tourName: string;
  fullName: string;
  phone: string;
  email: string;
  startDate: string;
  guestsCount: number;
  totalCost: number;
  notes?: string;
  createdAt: string;
  status: "yangi" | "tasdiqlangan" | "bekor_qilingan";
}

export interface ChatMessage {
  sender: "user" | "ai";
  content: string;
  timestamp: Date;
}

export interface PlannerQuery {
  destination: string;
  days: number;
  budget: string;
  interests: string[];
  travelers: string;
}
