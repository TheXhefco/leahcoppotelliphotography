export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  startingPrice: string;
  duration: string;
  includes: string[];
  addons?: string[];
  image: string;
  featured?: boolean;
  cta: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const packages: ServicePackage[] = [
  {
    id: "elopement",
    name: "Elopement",
    subtitle: "Intimate & Essential",
    description:
      "For couples who believe the vows matter more than the venue. Just the two of you — or a handful of your closest humans — in a place that means something.",
    startingPrice: "$1,800",
    duration: "2–4 hours",
    includes: [
      "Up to 4 hours of coverage",
      "Online gallery (300+ images)",
      "Print-release license",
      "Ceremony & intimate portraits",
      "One photographer",
    ],
    image:
      "https://images.unsplash.com/photo-1529634597503-139d3726fed5?w=800&auto=format&fit=crop&q=80",
    cta: "Inquire About Elopements",
  },
  {
    id: "half-day",
    name: "Half-Day Wedding",
    subtitle: "The Sweet Spot",
    description:
      "Everything essential — ceremony, portraits, and the golden-hour magic — without the marathon. Perfect for intimate weddings and micro-celebrations.",
    startingPrice: "$2,800",
    duration: "5–6 hours",
    includes: [
      "Up to 6 hours of coverage",
      "Online gallery (400+ images)",
      "Print-release license",
      "Getting-ready portraits",
      "Ceremony & family formals",
      "Couples portraits session",
      "One photographer",
    ],
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&auto=format&fit=crop&q=80",
    featured: true,
    cta: "Inquire About Half-Day",
  },
  {
    id: "full-day",
    name: "Full-Day Wedding",
    subtitle: "The Complete Story",
    description:
      "From getting ready to the last dance. Complete documentary coverage of every tear, laugh, and unrepeatable in-between moment your day holds.",
    startingPrice: "$4,200",
    duration: "8–10 hours",
    includes: [
      "Up to 10 hours of coverage",
      "Online gallery (700+ images)",
      "Print-release license",
      "Full getting-ready coverage",
      "Ceremony & cocktail hour",
      "Reception through send-off",
      "Two photographers",
      "Engagement session included",
    ],
    image:
      "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&auto=format&fit=crop&q=80",
    cta: "Inquire About Full-Day",
  },
  {
    id: "engagement",
    name: "Engagement Session",
    subtitle: "Your Love Story Starts Here",
    description:
      "A relaxed, fun session to get comfortable in front of the camera. We play games, explore a place you love, and you walk away with images that actually look like you.",
    startingPrice: "$450",
    duration: "1.5–2 hours",
    includes: [
      "Up to 2 hours of shooting",
      "Online gallery (100+ images)",
      "Print-release license",
      "Location guidance",
      "Outfit consultation",
    ],
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&auto=format&fit=crop&q=80",
    cta: "Book an Engagement Session",
  },
  {
    id: "portrait",
    name: "Portrait Session",
    subtitle: "Individuals & Families",
    description:
      "Individual, couple, or family portraits that feel real. Whether you're marking a milestone or just want beautiful photos of the people you love, this session is for you.",
    startingPrice: "$350",
    duration: "1–1.5 hours",
    includes: [
      "Up to 90 minutes of shooting",
      "Online gallery (75+ images)",
      "Print-release license",
      "Location scouting support",
    ],
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&auto=format&fit=crop&q=80",
    cta: "Book a Portrait Session",
  },
];

export const faqs: FAQItem[] = [
  {
    id: "1",
    question: "How far in advance should I book?",
    answer:
      "Wedding dates book 6–18 months out, especially for peak spring and fall weekends. For engagement and portrait sessions, 4–8 weeks notice is usually plenty. Reach out as soon as you're ready — I'd rather secure your date than risk missing it.",
  },
  {
    id: "2",
    question: "Do you travel outside Philadelphia?",
    answer:
      "Absolutely. I serve all of Pennsylvania, New Jersey, and New York — from barn venues in rural PA to Brooklyn rooftops. Travel within 100 miles of Philadelphia is included in all packages. Beyond that, a modest travel fee applies. I'll always be transparent about costs upfront.",
  },
  {
    id: "3",
    question: "When will we receive our photos?",
    answer:
      "Engagement and portrait sessions are delivered within 3 weeks. Wedding galleries are delivered within 8 weeks of your date. You'll receive a password-protected online gallery with full print-release and easy download options.",
  },
  {
    id: "4",
    question: "Do you shoot LGBTQ+ and non-traditional weddings?",
    answer:
      "Yes — wholeheartedly. All couples, all families, all love stories. This is a core part of who I am and the work I do. I've been featured by Catalyst Wedding Co. specifically for inclusive work, and I want every person who books with me to feel completely seen.",
  },
  {
    id: "5",
    question: "What if the weather is bad on our wedding day?",
    answer:
      "Some of my favorite photos have come from overcast skies, unexpected rain, and moody light. We'll work with whatever the day brings. I always scout indoor backup options and I come prepared with lighting for any situation.",
  },
  {
    id: "6",
    question: "Do you do second shooters?",
    answer:
      "The full-day package includes a second photographer. For other packages, a second shooter can be added for an additional fee. I work with a trusted network of local photographers whose style aligns with mine.",
  },
  {
    id: "7",
    question: "What's your editing style?",
    answer:
      "Warm, authentic, and cinematic. I aim for images that look timeless rather than trendy — colors that match what your eye actually saw, with rich contrast and intentional warmth. I don't do heavy filters or dramatic presets that date quickly.",
  },
];
