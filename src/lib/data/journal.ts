export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content?: string;
  category: string;
  location: string;
  date: string;
  readTime: string;
  coverImage: string;
  images?: string[];
  tags: string[];
}

export const journalPosts: JournalPost[] = [
  {
    id: "1",
    slug: "barn-at-forestville-wedding",
    title: "Emma & Marcus at The Barn at Forestville",
    subtitle: "A Midsummer Night in Bucks County",
    excerpt:
      "Golden late-afternoon light, wildflowers in mason jars, and two people completely lost in each other. This is the wedding that reminds me why I do this work.",
    category: "Weddings",
    location: "Bucks County, PA",
    date: "2024-09-14",
    readTime: "5 min read",
    coverImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1200&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&auto=format&fit=crop&q=80",
    ],
    tags: ["Rustic", "Outdoor", "Summer", "Pennsylvania"],
  },
  {
    id: "2",
    slug: "chelsea-hoboken-engagement",
    title: "Priya & Jess — Chelsea to Hoboken",
    subtitle: "Two cities, one story",
    excerpt:
      "We started in Chelsea with the High Line at golden hour, took the PATH to Hoboken, and ended with the Manhattan skyline glowing behind them. Real love in real places.",
    category: "Engagements",
    location: "New York, NY & Hoboken, NJ",
    date: "2024-10-22",
    readTime: "4 min read",
    coverImage:
      "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=1200&auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&auto=format&fit=crop&q=80",
    ],
    tags: ["Urban", "New York", "New Jersey", "LGBTQ+"],
  },
  {
    id: "3",
    slug: "winterthur-estate-wedding",
    title: "Sofia & Daniel at Winterthur",
    subtitle: "Surrounded by centuries of beauty",
    excerpt:
      "Winterthur is a dream venue for photographers — sweeping grounds, museum-quality interiors, and light that seems to cooperate at every turn. Sofia and Daniel made it unforgettable.",
    category: "Weddings",
    location: "Wilmington, DE",
    date: "2024-06-08",
    readTime: "6 min read",
    coverImage:
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&auto=format&fit=crop&q=80",
    tags: ["Museum", "Elegant", "Spring", "Delaware"],
  },
  {
    id: "4",
    slug: "anniversary-fairmount-park",
    title: "Three Years, Still Laughing",
    subtitle: "An anniversary session in Fairmount Park",
    excerpt:
      "Madison and Dave book with me every year for their anniversary. Watching their relationship evolve through photographs — that's a privilege that never gets old.",
    category: "Couples",
    location: "Philadelphia, PA",
    date: "2024-08-03",
    readTime: "3 min read",
    coverImage:
      "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1200&auto=format&fit=crop&q=80",
    tags: ["Anniversary", "Repeat Client", "Park", "Philadelphia"],
  },
  {
    id: "5",
    slug: "brooklyn-elopement",
    title: "Just the Two of You — A Brooklyn Elopement",
    subtitle: "On choosing intimacy over spectacle",
    excerpt:
      "They didn't want a wedding. They wanted a marriage. This Brooklyn elopement was exactly what they envisioned — just themselves, a few wildflowers, and two rings.",
    category: "Weddings",
    location: "Brooklyn, NY",
    date: "2024-04-19",
    readTime: "4 min read",
    coverImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&auto=format&fit=crop&q=80",
    tags: ["Elopement", "Brooklyn", "Intimate", "LGBTQ+"],
  },
  {
    id: "6",
    slug: "editorial-portrait-rittenhouse",
    title: "Finding Your Light — A Rittenhouse Portrait Session",
    subtitle: "On portraits and seeing yourself clearly",
    excerpt:
      "Not everyone feels comfortable in front of a camera. The goal of every portrait session is to change that — to create a space where you forget I'm even there.",
    category: "Portraits",
    location: "Philadelphia, PA",
    date: "2024-11-30",
    readTime: "3 min read",
    coverImage:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1200&auto=format&fit=crop&q=80",
    tags: ["Portrait", "Editorial", "Philadelphia"],
  },
];
