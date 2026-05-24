export type PortfolioCategory =
  | "all"
  | "weddings"
  | "engagements"
  | "couples"
  | "portraits";

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<PortfolioCategory, "all">;
  image: string;
  width: "narrow" | "wide";
  height: "short" | "tall";
  tags?: string[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "p1",
    title: "The Barn at Forestville",
    location: "Bucks County, PA",
    category: "weddings",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&auto=format&fit=crop&q=80",
    width: "wide",
    height: "tall",
    tags: ["Rustic", "Outdoor", "Golden Hour"],
  },
  {
    id: "p2",
    title: "Chelsea Engagement",
    location: "New York, NY",
    category: "engagements",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=700&auto=format&fit=crop&q=80",
    width: "narrow",
    height: "tall",
    tags: ["Urban", "Editorial"],
  },
  {
    id: "p3",
    title: "Winterthur Estate",
    location: "Wilmington, DE",
    category: "weddings",
    image:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=900&auto=format&fit=crop&q=80",
    width: "wide",
    height: "short",
    tags: ["Museum", "Elegant", "Indoor"],
  },
  {
    id: "p4",
    title: "Hoboken Waterfront",
    location: "Hoboken, NJ",
    category: "couples",
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&auto=format&fit=crop&q=80",
    width: "narrow",
    height: "tall",
    tags: ["Waterfront", "Sunset"],
  },
  {
    id: "p5",
    title: "Editorial Portrait",
    location: "Philadelphia, PA",
    category: "portraits",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=700&auto=format&fit=crop&q=80",
    width: "narrow",
    height: "tall",
    tags: ["Editorial", "Studio"],
  },
  {
    id: "p6",
    title: "Brooklyn Elopement",
    location: "Brooklyn, NY",
    category: "weddings",
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900&auto=format&fit=crop&q=80",
    width: "wide",
    height: "tall",
    tags: ["Urban", "Intimate", "Elopement"],
  },
  {
    id: "p7",
    title: "Spring Garden Session",
    location: "Philadelphia, PA",
    category: "engagements",
    image:
      "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=700&auto=format&fit=crop&q=80",
    width: "narrow",
    height: "short",
    tags: ["Garden", "Spring"],
  },
  {
    id: "p8",
    title: "Anniversary Portraits",
    location: "Fairmount Park, PA",
    category: "couples",
    image:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=900&auto=format&fit=crop&q=80",
    width: "wide",
    height: "short",
    tags: ["Park", "Candid", "Anniversary"],
  },
  {
    id: "p9",
    title: "Wissahickon Valley",
    location: "Philadelphia, PA",
    category: "portraits",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&auto=format&fit=crop&q=80",
    width: "narrow",
    height: "tall",
    tags: ["Nature", "Editorial"],
  },
  {
    id: "p10",
    title: "Rittenhouse Square",
    location: "Philadelphia, PA",
    category: "couples",
    image:
      "https://images.unsplash.com/photo-1500600739019-40bc4d8f5c5c?w=900&auto=format&fit=crop&q=80",
    width: "wide",
    height: "tall",
    tags: ["Urban", "City", "Golden Hour"],
  },
  {
    id: "p11",
    title: "Pines of Wharton",
    location: "New Jersey Pinelands",
    category: "weddings",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700&auto=format&fit=crop&q=80",
    width: "narrow",
    height: "short",
    tags: ["Rustic", "Forest", "Intimate"],
  },
  {
    id: "p12",
    title: "Penns Landing",
    location: "Philadelphia, PA",
    category: "engagements",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900&auto=format&fit=crop&q=80",
    width: "wide",
    height: "short",
    tags: ["Waterfront", "Urban", "Romantic"],
  },
];

export const categoryLabels: Record<PortfolioCategory, string> = {
  all: "All Work",
  weddings: "Weddings",
  engagements: "Engagements",
  couples: "Couples",
  portraits: "Portraits",
};
