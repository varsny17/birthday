export interface PhotoMemory {
  id: string;
  url: string;
  title: string;
  caption: string;
  date: string;
  location?: string;
  rotation?: number; // for polaroid tilt effect (-3 to 3 deg)
  isFirebase?: boolean;
}

export interface WishQuote {
  id: string;
  quote: string;
  author: string;
  category: 'love' | 'joy' | 'timeless' | 'inspiration';
}

export interface GuestWish {
  id: string;
  senderName: string;
  message: string;
  date: string;
  createdAt: number;
  likes: number;
  sealColor?: 'burgundy' | 'gold' | 'emerald';
}

export interface FirebaseConfigStatus {
  isConfigured: boolean;
  projectId?: string;
  usingFallback: boolean;
}
