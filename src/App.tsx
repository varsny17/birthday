import React, { useState, useEffect } from "react";
import { PasswordModal } from "./components/PasswordModal";
import { EnvelopeCard } from "./components/EnvelopeCard";
import { VintageGallery } from "./components/VintageGallery";
// import { QuotesCarousel } from "./components/QuotesCarousel";
import { CandleWish } from "./components/CandleWish";
// import { WishBook } from './components/WishBook';
import { GramophonePlayer } from "./components/GramophonePlayer";
import { PhotoMemory, GuestWish } from "./types";
import {
  subscribePhotos,
  subscribeWishes,
  getFirebaseStatus,
} from "./services/firebase";
import {
  Sparkles,
  Crown,
  Heart,
  Lock,
  Key,
  RefreshCw,
  Feather,
  Database,
} from "lucide-react";
import { uploadImageToGitHub } from "./services/githubUpload";
import { manualPhotos } from "./data/manualPhotos";
import { PartyPopper } from "./components/PartyPopper";
const UNLOCK_STORAGE_KEY = "anni_card_unlocked";
export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return localStorage.getItem(UNLOCK_STORAGE_KEY) === "true";
  });
  const [showPopper, setShowPopper] = useState(false);
  const [photos, setPhotos] = useState<PhotoMemory[]>([]);
  // ...rest stays the same

  const handleUnlock = () => {
    localStorage.setItem(UNLOCK_STORAGE_KEY, "true");
    setIsUnlocked(true);
    setShowPopper(true);
  };

  const handleLockCard = () => {
    localStorage.removeItem(UNLOCK_STORAGE_KEY);
    setIsUnlocked(false);
  };

  // const [isUnlocked, setIsUnlocked] = useState(false);
  // const [photos, setPhotos] = useState<PhotoMemory[]>([]);
  const [wishes, setWishes] = useState<GuestWish[]>([]);
  const [firebaseStatus, setFirebaseStatus] = useState(getFirebaseStatus());

  // Real-time listener for photos and wishes across all devices
  useEffect(() => {
    /*     const unsubPhotos = subscribePhotos((updatedPhotos) => {
      setPhotos(updatedPhotos);
    }); */
    const unsubPhotos = subscribePhotos((updatedPhotos) => {
      setPhotos([...manualPhotos, ...updatedPhotos]); // manual ones always shown first
    });

    const unsubWishes = subscribeWishes((updatedWishes) => {
      setWishes(updatedWishes);
    });

    return () => {
      unsubPhotos();
      unsubWishes();
    };
  }, []);

  /*   const handleLockCard = () => {
    setIsUnlocked(false);
  }; */

  return (
    <div className="min-h-screen vintage-dark-bg text-[#2F1B3A] font-serif-vintage relative overflow-x-hidden pb-16">
      <PartyPopper trigger={showPopper} /> {/* NEW */}
      {/* Floating Sparkles Ambient FX */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30 z-0">
        <div className="absolute top-1/4 left-10 text-[#B8860B] text-xl floating-sparkle">
          ✦
        </div>
        <div
          className="absolute top-1/3 right-12 text-[#C9A227] text-2xl floating-sparkle"
          style={{ animationDelay: "2s" }}
        >
          ✧
        </div>
        <div
          className="absolute top-2/3 left-1/5 text-[#B8860B] text-lg floating-sparkle"
          style={{ animationDelay: "4s" }}
        >
          ✦
        </div>
        <div
          className="absolute bottom-1/4 right-1/4 text-[#C9A227] text-2xl floating-sparkle"
          style={{ animationDelay: "1s" }}
        >
          ✧
        </div>
      </div>
      {/* PASSWORD GATE MODAL (Shows if locked) */}
      {/* {!isUnlocked && <PasswordModal onUnlock={() => setIsUnlocked(true)} />} */}
      {!isUnlocked && <PasswordModal onUnlock={handleUnlock} />}
      {/* MAIN VINTAGE BIRTHDAY CARD PAGE */}
      {isUnlocked && (
        <div className="relative z-10 animate-fade-in">
          {/* Top Vintage Navigation Header */}
          <header className="sticky top-0 z-30 bg-[#4A2C6B]/90 backdrop-blur-md border-b border-[#C9A227] shadow-xl px-4 py-3">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#6B3FA0] to-[#4A2C6B] border border-[#C9A227] flex items-center justify-center shadow">
                  <Crown className="w-5 h-5 text-[#C9A227]" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-display-vintage text-[#B8860B] tracking-wide">
                    Anni&apos;s Vintage Birthday
                  </h1>
                  <p className="text-[10px] font-cinzel text-[#B8860B] uppercase tracking-widest">
                    July 2026 Royale Edition
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleLockCard}
                  className="px-3 py-1.5 bg-[#4A2C6B] hover:bg-[#8A5BB5] border border-[#C9A227] rounded text-xs text-[#C9A227] font-cinzel flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Lock card with password"
                >
                  <Lock className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span className="hidden sm:inline">Lock Card</span>
                </button>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="py-6 space-y-12">
            {/* 1. Wax Sealed Envelope Birthday Greeting Card */}
            <EnvelopeCard recipientName="Anni" />

            {/* 2. Candlelight Wish Ritual */}
            <CandleWish />

            {/* 3. Polaroid Memory Photo Gallery */}
            <VintageGallery
              photos={photos}
              onPhotosChange={setPhotos}
              isFirebaseConnected={firebaseStatus.isConfigured}
            />

            {/* 4. Vintage Quotes Carousel */}
            {/* <QuotesCarousel /> */}

            {/* 5. Guestbook Wish Vault */}
            {/* <WishBook wishes={wishes} onWishesChange={setWishes} /> */}
          </main>

          {/* Floating Gramophone Vinyl Record Music Player */}
          <GramophonePlayer />

          {/* Vintage Footer */}
          <footer className="mt-16 pt-8 pb-12 border-t border-[#C9A227] text-center text-xs font-serif-vintage text-[#6B4C7A]">
            <div className="max-w-xl mx-auto px-4 space-y-2">
              <div className="flex items-center justify-center gap-2 text-[#C9A227] font-cinzel tracking-widest uppercase">
                <Sparkles className="w-4 h-4 text-[#C9A227]" />
                Happy Birthday Anni! May your wrinkles only come from laughing
                too much.
                <Sparkles className="w-4 h-4 text-[#C9A227] " />
              </div>
              <p className="italic text-[20px] text-[#C9A227]">
                &ldquo;You're not getting older... you're becoming a classic
                collectible.&rdquo;
              </p>
              <div className="text-[15px] font-mono text-[#C9A227] pt-2">
                Developed by Anni's favorite troublemaker • July 2026
              </div>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
