export interface Monastery {
  id: string;
  name: string;
  lat: number;
  lon: number;
  image?: string;
  location: string;
  description: string;
  history: string;
  gallery: string[];
  events: { date: string; title: string }[];
}

export const MONASTERIES: Monastery[] = [
  {
    id: "rumtek",
    name: "Rumtek Monastery",
    lat: 27.3337,
    lon: 88.6163,
    image:
      "https://images.pexels.com/photos/31215081/pexels-photo-31215081.jpeg?auto=compress&cs=tinysrgb&w=800",
    location: "Gangtok, East Sikkim",
    description:
      "Seat of the Karmapa lineage, Rumtek is one of Sikkim’s most important monasteries, known for its vibrant rituals and exquisite murals.",
    history:
      "Originally built in the 16th century and rebuilt in the 1960s, Rumtek houses rare scriptures and sacred objects of the Karma Kagyu school.",
    gallery: [
      "https://images.pexels.com/photos/31215081/pexels-photo-31215081.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8348265/pexels-photo-8348265.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/5204433/pexels-photo-5204433.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    events: [
      { date: "Feb", title: "Losar (Tibetan New Year)" },
      { date: "Apr", title: "Monlam Chenmo (Great Prayer)" },
    ],
  },
  {
    id: "enchey",
    name: "Enchey Monastery",
    lat: 27.3412,
    lon: 88.6169,
    image:
      "https://images.pexels.com/photos/8348265/pexels-photo-8348265.jpeg?auto=compress&cs=tinysrgb&w=800",
    location: "Gangtok, East Sikkim",
    description:
      "A serene hermitage-turned-monastery overlooking Gangtok, famed for the vibrant Chaam (mask) dances.",
    history:
      "Established in the 19th century by Lama Drupthob Karpo, Enchey follows the Nyingma order and is revered for its protective deities.",
    gallery: [
      "https://images.pexels.com/photos/8348265/pexels-photo-8348265.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/700297/pexels-photo-700297.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/139239/pexels-photo-139239.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    events: [
      { date: "Dec", title: "Enchey Chaam (Mask Dance)" },
      { date: "Jan", title: "Butter Lamp Offering" },
    ],
  },
  {
    id: "pemayangtse",
    name: "Pemayangtse Monastery",
    lat: 27.3006,
    lon: 88.2326,
    image:
      "https://images.pexels.com/photos/5204433/pexels-photo-5204433.jpeg?auto=compress&cs=tinysrgb&w=800",
    location: "Pelling, West Sikkim",
    description:
      "Among the oldest in Sikkim, Pemayangtse offers sweeping views of Khangchendzonga and preserves intricate wooden art.",
    history:
      "Founded in the 17th century by Lama Lhatsun Chempo, it belongs to the Nyingma sect and is known for the ‘Zangdok Palri’ wooden structure.",
    gallery: [
      "https://images.pexels.com/photos/5204433/pexels-photo-5204433.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/31215081/pexels-photo-31215081.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8348265/pexels-photo-8348265.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    events: [
      { date: "Feb", title: "Cham Dance Festival" },
      { date: "Jun", title: "Monastic Debates" },
    ],
  },
  {
    id: "tashiding",
    name: "Tashiding Monastery",
    lat: 27.2856,
    lon: 88.3316,
    image:
      "https://images.pexels.com/photos/139239/pexels-photo-139239.jpeg?auto=compress&cs=tinysrgb&w=800",
    location: "West Sikkim",
    description:
      "A sacred hilltop site believed to purify sins, surrounded by chortens and prayer flags.",
    history:
      "Built in the 17th century by Ngadak Sempa Chempo, Tashiding is central to Bumchu—a holy water ceremony marking the New Year.",
    gallery: [
      "https://images.pexels.com/photos/139239/pexels-photo-139239.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/700297/pexels-photo-700297.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/31215081/pexels-photo-31215081.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    events: [
      { date: "Jan", title: "Bumchu (Holy Water)" },
      { date: "Sep", title: "Mask Dance Rituals" },
    ],
  },
  {
    id: "phodong",
    name: "Phodong Monastery",
    lat: 27.4336,
    lon: 88.5748,
    image:
      "https://images.pexels.com/photos/700297/pexels-photo-700297.jpeg?auto=compress&cs=tinysrgb&w=800",
    location: "North Sikkim",
    description:
      "A Kagyu monastery known for its annual Cham dances and tranquil surroundings.",
    history:
      "Built in the early 18th century under the patronage of the Chogyal, Phodong has been rebuilt and remains active with a resident monastic community.",
    gallery: [
      "https://images.pexels.com/photos/700297/pexels-photo-700297.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/8348265/pexels-photo-8348265.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/5204433/pexels-photo-5204433.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ],
    events: [
      { date: "Dec", title: "Phodong Cham" },
      { date: "Mar", title: "Prayer Gathering" },
    ],
  },
];
