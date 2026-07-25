import React, { useState } from "react";
import {
  Mail,
  Sparkles,
  Heart,
  Crown,
  Gift,
  RefreshCw,
  Feather,
} from "lucide-react";

interface EnvelopeCardProps {
  recipientName?: string;
}

export const EnvelopeCard: React.FC<EnvelopeCardProps> = ({
  recipientName = "Anni",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [letterReadMode, setLetterReadMode] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setTimeout(() => setLetterReadMode(true), 400);
    } else {
      setLetterReadMode(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4">
      {/* Container with Vintage Framing */}
      <div className="relative bg-[#EADCF8] border-2 border-[#C9A227] rounded-2xl p-6 sm:p-10 shadow-2xl gold-border text-center overflow-hidden">
        {/* Decorative corner flourishes */}
        <div className="absolute top-3 left-3 text-[#C9A227] opacity-40 font-serif text-2xl select-none">
          ❧
        </div>
        <div className="absolute top-3 right-3 text-[#C9A227] opacity-40 font-serif text-2xl select-none">
          ❧
        </div>
        <div className="absolute bottom-3 left-3 text-[#C9A227] opacity-40 font-serif text-2xl select-none">
          ❧
        </div>
        <div className="absolute bottom-3 right-3 text-[#C9A227] opacity-40 font-serif text-2xl select-none">
          ❧
        </div>

        {!isOpen ? (
          /* CLOSED VAX-SEALED ENVELOPE STAGE */
          <div className="py-8 sm:py-12 flex flex-col items-center justify-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4A2C6B] border border-[#C9A227] text-xs text-[#B8860B] font-cinzel tracking-widest uppercase">
              <Mail className="w-4 h-4 text-[#C9A227]" />
              Special Delivery for {recipientName}
            </div>

            {/* Vintage Envelope Graphic */}
            <div
              onClick={toggleOpen}
              className="group relative w-72 sm:w-96 h-48 sm:h-60 bg-[#F8F1FF] border-2 border-[#C9A227] rounded-lg shadow-2xl cursor-pointer flex flex-col items-center justify-center p-6 transform hover:scale-105 transition-all duration-500 overflow-hidden"
              title="Click wax seal to open card"
            >
              {/* Flap Triangles */}
              <div className="absolute top-0 inset-x-0 h-24 bg-[#EADCF8] border-b border-[#C9A227] clip-envelope-flap"></div>

              {/* Recipient Calligraphy Tag */}
              <div className="z-10 bg-[#4A2C6B]/90 border border-[#C9A227] px-6 py-2.5 rounded shadow-sm font-script text-3xl sm:text-4xl text-[#F8F1FF]">
                Dearest {recipientName}
              </div>

              {/* Centered Wax Seal Button */}
              <div className="z-20 mt-4 flex items-center justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#6B3FA0] via-[#8A5BB5] to-[#4A2C6B] border-2 border-[#B8860B] flex flex-col items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Heart className="w-7 h-7 text-white fill-white/30 drop-shadow" />
                  <span className="text-[9px] font-cinzel text-[#B8860B] font-bold mt-0.5 tracking-tighter">
                    BREAK SEAL
                  </span>
                </div>
              </div>

              <div className="z-10 mt-2 text-10px font-serif-vintage italic text-[#6B4C7A] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#C9A227] " />
                Click to open wax seal
              </div>
            </div>

            <p className="font-serif-vintage text-[#6B4C7A] text-sm sm:text-base italic max-w-md">
              &ldquo;🎀 The Secret Lies Beyond the Seal.&rdquo;
            </p>
          </div>
        ) : (
          /* OPENED UNFOLDED LETTER STAGE */
          <div className="relative animate-fade-in transition-all duration-700">
            {/* Parchment Paper Card Container */}
            <div className="vintage-parchment rounded-xl p-6 sm:p-12 text-[#2c1f14] shadow-2xl border border-[#b89c72] relative">
              {/* Header Stamp */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#a88d68] pb-4 mb-6">
                <div className="text-left">
                  <div className="flex items-center gap-2 text-xs font-cinzel text-[#8c6b43] tracking-widest uppercase">
                    <Crown className="w-4 h-4 text-[#C9A227]" />
                    Royale Birthday Edition
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-script text-[#6B3FA0] mt-1">
                    Happy Birthday, {recipientName}!
                  </h1>
                </div>

                <div className="flex items-center gap-2 bg-[#EADCF8] border border-[#C9A227] px-3 py-1.5 rounded text-xs font-serif-vintage italic text-[#6B4C7A]">
                  <Feather className="w-4 h-4 text-[#8b0000]" />
                  July 2026
                </div>
              </div>

              {/* Body Letter Content */}
              <div className="font-serif-vintage text-base sm:text-xl text-[#2F1B3A] leading-relaxed space-y-4 text-left italic">
                <p>
                  Dearest{" "}
                  <strong className="font-display-vintage text-[#6B3FA0] not-italic">
                    {recipientName}
                  </strong>
                  ,
                </p>
                <p>
                  A great lady who has the courage and strength to live with my
                  brother...
                </p>
                <p>
                  I want you to know how much i have enjoyed annoying you all
                  this time and how excited i am to continue this in the
                  future...
                </p>
                <p className="text-right pt-4 font-script text-3xl sm:text-4xl text-[#6B3FA0]">
                  With all our love & warmest wishes ♥
                </p>
              </div>

              {/* Bottom Interactive Bar */}
              <div className="mt-8 pt-6 border-t border-[#a88d68] flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={toggleOpen}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#6B3FA0] hover:bg-[#8A5BB5] text-white text-xs sm:text-sm font-cinzel rounded border border-[#a88d68] transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4 text-[#B8860B]" />
                  Reseal Envelope
                </button>

                <div className="flex items-center gap-2 text-xs font-cinzel text-[#8c6b43]">
                  <Gift className="w-4 h-4 text-[#6B3FA0]" />
                  Scroll down for photos & wishes
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
