import React, { useState, useEffect, useRef } from "react";
import { Disc, Play, Pause, Volume2, VolumeX, Music } from "lucide-react";

export const GramophonePlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startVintageTune = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // Traditional Happy Birthday melody frequencies
      // C4, C4, D4, C4, F4, E4
      const happyBirthdayNotes = [
        261.63, 261.63, 293.66, 261.63, 349.23, 329.63, 261.63, 261.63, 293.66,
        261.63, 392.0, 349.23, 261.63, 261.63, 523.25, 440.0, 349.23, 329.63,
        293.66, 466.16, 466.16, 440.0, 349.23, 392.0, 349.23,
      ];

      let noteIdx = 0;
      const playNextNote = () => {
        if (!ctx || ctx.state === "closed") return;
        const freq = happyBirthdayNotes[noteIdx];
        noteIdx = (noteIdx + 1) % happyBirthdayNotes.length;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Soft music box warm sine timbre
        osc.type = "sine";
        osc.frequency.value = freq;

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      };

      playNextNote();
      intervalRef.current = setInterval(playNextNote, 500);
      setIsPlaying(true);
    } catch (e) {
      console.log("Audio init failed", e);
    }
  };

  const stopVintageTune = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "running") {
      audioCtxRef.current.suspend();
    }
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopVintageTune();
    } else {
      startVintageTune();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="bg-[#4A2C6B] border-2 border-[#C9A227] rounded-full p-2.5 shadow-2xl gold-border flex items-center gap-3 pr-4 text-[#2F1B3A]">
        {/* Spinning Vinyl Icon */}
        <div
          className={`w-10 h-10 rounded-full bg-[#F8F1FF] border border-[#B8860B] flex items-center justify-center ${isPlaying ? "animate-spin" : ""}`}
        >
          <Disc className="w-6 h-6 text-[#C9A227]" />
        </div>

        <div className="hidden sm:block text-left">
          <div className="text-[10px] font-cinzel text-[#C9A227] uppercase tracking-wider flex items-center gap-1">
            <Music className="w-3 h-3" />
            Gramophone Tune
          </div>
          <div className="text-xs font-serif-vintage italic text-[#C9A227]">
            Anni&apos;s Birthday Waltz
          </div>
        </div>
        <button
          onClick={togglePlay}
          className="p-2 bg-[#6B3FA0] hover:bg-[#8A5BB5] text-white rounded-full border border-[#C9A227] transition-transform hover:scale-110 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" />
          )}
        </button>
      </div>
    </div>
  );
};
