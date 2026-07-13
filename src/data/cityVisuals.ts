export type CityVisual = {
  image: string;
  monument: string;
  highlight: string;
  emoji: string;
};

export const CITY_VISUALS: Record<string, CityVisual> = {
  Jaipur: {
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1920&q=80",
    monument: "Hawa Mahal",
    highlight: "Amber Fort · Johari Bazaar · Dal Baati",
    emoji: "🏰",
  },
  Goa: {
    image:
      "https://images.unsplash.com/photo-1512343879784-96081ece6bdd?auto=format&fit=crop&w=1920&q=80",
    monument: "Basilica of Bom Jesus",
    highlight: "Beaches · Fish curry · Portuguese heritage",
    emoji: "🏖️",
  },
  Mumbai: {
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1920&q=80",
    monument: "Gateway of India",
    highlight: "Marine Drive · Vada Pav · Elephanta Caves",
    emoji: "🌆",
  },
  Delhi: {
    image:
      "https://images.unsplash.com/photo-1587474260587-136574528ed5?auto=format&fit=crop&w=1920&q=80",
    monument: "India Gate",
    highlight: "Red Fort · Chandni Chowk · Qutub Minar",
    emoji: "🕌",
  },
  Bangalore: {
    image:
      "https://images.unsplash.com/photo-1596178060815-917adbd54408?auto=format&fit=crop&w=1920&q=80",
    monument: "Vidhana Soudha",
    highlight: "Lalbagh · Cubbon Park · Filter coffee",
    emoji: "🌳",
  },
  "Kerala (Munnar)": {
    image:
      "https://images.unsplash.com/photo-1602216059366-3e40ec7b1978?auto=format&fit=crop&w=1920&q=80",
    monument: "Munnar Tea Gardens",
    highlight: "Backwaters · Appam · Spice plantations",
    emoji: "🍃",
  },
  Udaipur: {
    image:
      "https://images.unsplash.com/photo-1609137144818-7d903785aaa4?auto=format&fit=crop&w=1920&q=80",
    monument: "Lake Pichola",
    highlight: "City Palace · Boat rides · Laal maas",
    emoji: "🛶",
  },
  Varanasi: {
    image:
      "https://images.unsplash.com/photo-1561361513-0992d395f8dd?auto=format&fit=crop&w=1920&q=80",
    monument: "Dashashwamedh Ghat",
    highlight: "Ganga Aarti · Kachori · Ancient temples",
    emoji: "🪔",
  },
  Rishikesh: {
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1920&q=80",
    monument: "Laxman Jhula",
    highlight: "Yoga ashrams · River rafting · Ganga aarti",
    emoji: "🧘",
  },
  Shimla: {
    image:
      "https://images.unsplash.com/photo-1626623348496-35632dd0c8d4?auto=format&fit=crop&w=1920&q=80",
    monument: "The Ridge",
    highlight: "Mall Road · Toy train · Himalayan views",
    emoji: "🏔️",
  },
};

export const DEFAULT_VISUAL: CityVisual = {
  image:
    "https://images.unsplash.com/photo-1524494202331-ead286c648f9?auto=format&fit=crop&w=1920&q=80",
  monument: "Incredible India",
  highlight: "Monuments · Culture · Cuisine",
  emoji: "🇮🇳",
};

export function getCityVisual(cityName: string): CityVisual | null {
  if (!cityName.trim()) return null;
  return CITY_VISUALS[cityName] ?? {
    ...DEFAULT_VISUAL,
    monument: cityName,
    highlight: "Discover local culture, food & hidden gems",
    emoji: "📍",
  };
}
