import { PhotoMemory, WishQuote, GuestWish } from "../types";

export const VALID_PASSWORDS = ["270726"];

export const DEFAULT_PHOTOS: PhotoMemory[] = [
/*   {
    id: "photo-1",
    url: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80",
    title: "Warm Memories",
    caption:
      "A golden afternoon filled with laughter, tea, and everlasting warmth.",
    date: "Autumn 2024",
    location: "Cozy Garden Parlor",
    rotation: -2,
  },
  {
    id: "photo-2",
    url: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=800&q=80",
    title: "Blooming Joy",
    caption:
      "Fresh blooms for Anni on your special day. May your path always flower.",
    date: "Spring Morning",
    location: "Vintage Rose Garden",
    rotation: 1.5,
  },
  {
    id: "photo-3",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    title: "Radiant Smile",
    caption:
      "Your elegance and kind heart light up every room you enter, Anni.",
    date: "Celebration Day",
    location: "Memory Lane",
    rotation: -1,
  },
  {
    id: "photo-4",
    url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=80",
    title: "Vintage Lights",
    caption: "Dancing under golden fairy lights as time stands still.",
    date: "Summer Twilight",
    location: "The Old Courtyard",
    rotation: 2,
  },
  {
    id: "photo-5",
    url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
    title: "Birthday Magic",
    caption:
      "A toast to another beautiful year, new dreams, and sweet memories.",
    date: "July Special",
    location: "Celebration Hall",
    rotation: -2.5,
  },
  {
    id: "photo-6",
    url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
    title: "Golden Moments",
    caption:
      "Treasured chapters of love, joy, and unforgettable stories together.",
    date: "Timeless",
    location: "Heart & Soul",
    rotation: 1.2,
  }, */
];

export const VINTAGE_QUOTES: WishQuote[] = [
  {
    id: "q1",
    quote:
      "Count your age by friends, not years. Count your life by smiles, not tears.",
    author: "John Lennon",
    category: "timeless",
  },
  {
    id: "q2",
    quote:
      "To Anni: May your year ahead be wrapped in velvet, touched with gold, and filled with endless peace and laughter.",
    author: "Vintage Blessing",
    category: "love",
  },
  {
    id: "q3",
    quote:
      "Wrinkles should merely indicate where smiles have been, and every year adds a brushstroke of grace to your canvas.",
    author: "Mark Twain",
    category: "inspiration",
  },
  {
    id: "q4",
    quote:
      "Dearest Anni, you are like fine vintage wine—gaining elegance, depth, and sweet sophistication with every passing year.",
    author: "Heartfelt Wishes",
    category: "love",
  },
  {
    id: "q5",
    quote:
      "Life is a beautiful collection of quiet moments, joyful giggles, and golden memories. Happy Birthday, Anni!",
    author: "Anonymous",
    category: "joy",
  },
];

export const DEFAULT_WISHES: GuestWish[] = [
  {
    id: "w-1",
    senderName: "Your Beloved Friends",
    message:
      "Happy Birthday Anni! Wishing you a year filled with endless joy, gentle sunshine, and all the love in the world!",
    date: "July 2026",
    createdAt: Date.now() - 100000,
    likes: 5,
    sealColor: "burgundy",
  },
  {
    id: "w-2",
    senderName: "Family with Love",
    message:
      "To our sweetest Anni, may your special day bring you as much happiness as you bring to everyone around you.",
    date: "July 2026",
    createdAt: Date.now() - 50000,
    likes: 8,
    sealColor: "gold",
  },
];
