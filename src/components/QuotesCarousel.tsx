import React, { useState } from "react";
import { VINTAGE_QUOTES } from "../data/defaultData";
import {
  Quote as QuoteIcon,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Sparkles,
  Heart,
} from "lucide-react";

export const QuotesCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentQuote = VINTAGE_QUOTES[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % VINTAGE_QUOTES.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + VINTAGE_QUOTES.length) % VINTAGE_QUOTES.length,
    );
  };

  const handleCopy = () => {
    const textToCopy = `"${currentQuote.quote}" - ${currentQuote.author}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full max-w-4xl mx-auto my-10 px-4">
      {/* Decorative Outer Border Box */}
      <div className="relative bg-[#1a130e] border-2 border-[#C9A227] rounded-2xl p-6 sm:p-10 shadow-2xl gold-border text-center overflow-hidden">
        {/* Top Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4A2C6B] border border-[#C9A227] text-xs text-[#B8860B] font-cinzel tracking-widest uppercase mb-6">
          <QuoteIcon className="w-4 h-4 text-[#C9A227]" />
          Vintage Quotes & Blessings
        </div>

        {/* Vintage Parchment Quote Card */}
        <div className="vintage-parchment rounded-xl p-8 sm:p-12 text-[#2c1f14] shadow-xl border border-[#b89c72] relative min-h-[240px] flex flex-col justify-between">
          <div className="absolute top-4 left-4 text-[#7a1818] opacity-20">
            <QuoteIcon className="w-12 h-12 rotate-180" />
          </div>

          <div className="relative z-10 py-4">
            <p className="font-serif-vintage text-xl sm:text-2xl text-[#3a291a] leading-relaxed italic font-medium">
              &ldquo;{currentQuote.quote}&rdquo;
            </p>
            <p className="font-script text-2xl sm:text-3xl text-[#7a1818] mt-4 font-bold">
              — {currentQuote.author}
            </p>
          </div>

          {/* Bottom Card Controls */}
          <div className="flex items-center justify-between border-t border-[#a88d68] pt-4 mt-6">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#e8d2b8] hover:bg-[#d8be9f] border border-[#a88d68] rounded text-xs font-serif-vintage text-[#3a291a] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-700" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#8b0000]" />
                  <span>Copy Quote</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-2 bg-[#3a291a] hover:bg-[#251a10] text-[#2F1B3A] rounded-full border border-[#a88d68] transition-colors cursor-pointer"
                title="Previous Quote"
              >
                <ChevronLeft className="w-4 h-4 text-[#B8860B]" />
              </button>

              <span className="text-xs font-mono text-[#7a5b3e] px-2">
                {currentIndex + 1} / {VINTAGE_QUOTES.length}
              </span>

              <button
                onClick={handleNext}
                className="p-2 bg-[#3a291a] hover:bg-[#251a10] text-[#2F1B3A] rounded-full border border-[#a88d68] transition-colors cursor-pointer"
                title="Next Quote"
              >
                <ChevronRight className="w-4 h-4 text-[#B8860B]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
