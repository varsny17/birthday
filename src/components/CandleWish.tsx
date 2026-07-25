import React, { useState } from "react";
import { Flame, Sparkles, RefreshCw, Heart, Music } from "lucide-react";

export const CandleWish: React.FC = () => {
  const [isLit, setIsLit] = useState(true);
  const [wishMade, setWishMade] = useState(false);
  const [wishText, setWishText] = useState("");

  // Synthesize gentle chime using Web Audio API
  const playBirthdayChime = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // Arpeggio notes: C5, E5, G5, C6
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;

        gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.15);
        gain.gain.linearRampToValueAtTime(
          0.15,
          ctx.currentTime + idx * 0.15 + 0.05,
        );
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + idx * 0.15 + 1.2,
        );

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + idx * 0.15);
        osc.stop(ctx.currentTime + idx * 0.15 + 1.3);
      });
    } catch (e) {
      console.log("Audio Context unavailable", e);
    }
  };

  const blowOutCandle = () => {
    setIsLit(false);
    setWishMade(true);
    playBirthdayChime();
  };

  const relightCandle = () => {
    setIsLit(true);
    setWishMade(false);
  };

  return (
    <section className="w-full max-w-2xl mx-auto my-10 px-4">
      <div className="relative bg-[#EADCF8] border-2 border-[#C9A227] rounded-2xl p-6 sm:p-8 shadow-2xl gold-border text-center overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A2C6B] border border-[#C9A227] text-xs text-[#B8860B] font-cinzel tracking-widest uppercase mb-4">
          <Flame className="w-4 h-4 text-[#B8860B]" />
          Candlelight Wish Ritual
        </div>

        <h3 className="text-2xl sm:text-3xl font-display-vintage text-[#B8860B] mb-2">
          Make a Wish for Anni
        </h3>

        <p className="font-serif-vintage text-sm sm:text-base text-[#6B4C7A] italic mb-6">
          &ldquo;Close your eyes, make a heartfelt wish for Anni, and blow out
          the vintage candle.&rdquo;
        </p>

        {/* Vintage Candle Graphic */}
        <div className="py-6 flex flex-col items-center justify-center">
          <div
            onClick={isLit ? blowOutCandle : relightCandle}
            className="relative cursor-pointer group flex flex-col items-center"
            title={
              isLit ? "Click to blow out candle" : "Click to relight candle"
            }
          >
            {/* Candle Flame & Glow */}
            {isLit ? (
              <div className="relative flex flex-col items-center mb-1">
                {/* Outer Glow Halo */}
                <div className="absolute -top-6 w-16 h-16 bg-[#ffd700] opacity-30 rounded-full blur-md animate-pulse"></div>
                {/* Flame shape */}
                <div className="w-5 h-8 bg-gradient-to-t from-[#ff4500] via-[#ffa500] to-[#ffff99] rounded-full candle-flame-anim shadow-lg border border-[#ffff00]/50"></div>
                {/* Wick */}
                <div className="w-1 h-3 bg-[#2a1a08]"></div>
              </div>
            ) : (
              <div className="relative flex flex-col items-center mb-1">
                {/* Smoke wisps */}
                <div className="w-1.5 h-6 bg-gradient-to-t from-[#888888]/40 to-transparent rounded-full animate-bounce"></div>
                {/* Burned Wick */}
                <div className="w-1 h-3 bg-[#120a00]"></div>
              </div>
            )}

            {/* Candle Pillar */}
            <div className="w-10 h-28 bg-gradient-to-r from-[#e8d5c4] via-[#f5e9dc] to-[#cbb29b] border border-[#b8986a] rounded-t-sm shadow-xl relative overflow-hidden">
              {/* Wax Dripping Pattern */}
              <div className="absolute top-0 inset-x-0 h-4 bg-[#fbf5ee] rounded-b-md opacity-80"></div>
              <div className="absolute top-3 left-2 w-2 h-6 bg-[#fbf5ee] rounded-b-full"></div>
              <div className="absolute top-2 right-2 w-1.5 h-8 bg-[#fbf5ee] rounded-b-full"></div>
            </div>

            {/* Brass Candle Holder Stand */}
            <div className="w-20 h-4 bg-gradient-to-r from-[#b8860b] via-[#ffd700] to-[#8b6508] border border-[#C9A227] rounded-full shadow-lg -mt-1"></div>
            <div className="w-28 h-2 bg-gradient-to-r from-[#8b6508] via-[#b8860b] to-[#5c4305] rounded-full shadow-md"></div>
          </div>

          <div className="mt-4">
            {isLit ? (
              <button
                onClick={blowOutCandle}
                className="px-6 py-2.5 bg-gradient-to-r from-[#6B3FA0] via-[#8A5BB5] to-[#4A2C6B] hover:from-[#8A5BB5] hover:to-[#6B3FA0] text-white font-cinzel text-xs sm:text-sm font-semibold rounded-lg border border-[#B8860B] shadow cursor-pointer transition-transform hover:scale-105"
              >
                🌬️ Blow Out Candle & Wish!
              </button>
            ) : (
              <div className="space-y-3 animate-fade-in">
                <div className="p-3 bg-[#4A2C6B] border border-[#C9A227] rounded-lg text-sm font-serif-vintage text-[#B8860B] italic">
                  ✨ Your wish for Anni has been sent into the universe with
                  warmth & grace! ✨
                </div>
                <button
                  onClick={relightCandle}
                  className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#F8F1FF] hover:bg-[#EADCF8] text-[#C9A227] font-cinzel text-xs rounded border border-[#C9A227] cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Relight Candle
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
