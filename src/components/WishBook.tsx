import React, { useState } from "react";
import { GuestWish } from "../types";
import {
  Feather,
  Send,
  Heart,
  Sparkles,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { addWish, likeWish } from "../services/firebase";

interface WishBookProps {
  wishes: GuestWish[];
  onWishesChange: (updatedWishes: GuestWish[]) => void;
}

export const WishBook: React.FC<WishBookProps> = ({
  wishes,
  onWishesChange,
}) => {
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [sealColor, setSealColor] = useState<"burgundy" | "gold" | "emerald">(
    "burgundy",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsSubmitting(true);
    try {
      const createdWish = await addWish({
        senderName: senderName.trim() || "Well-Wisher",
        message: message.trim(),
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        }),
        sealColor,
      });

      onWishesChange([createdWish, ...wishes]);
      setSenderName("");
      setMessage("");
    } catch (err) {
      console.error("Error adding wish", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (id: string, currentLikes: number) => {
    const updatedLikes = await likeWish(id, currentLikes);
    onWishesChange(
      wishes.map((w) => (w.id === id ? { ...w, likes: updatedLikes } : w)),
    );
  };

  const sealColorMap = {
    burgundy: "from-[#8b0000] via-[#A83232] to-[#500000] border-[#B8860B]",
    gold: "from-[#b8860b] via-[#ffd700] to-[#8b6508] border-[#ffffff]",
    emerald: "from-[#004d25] via-[#008040] to-[#002b15] border-[#B8860B]",
  };

  return (
    <section className="w-full max-w-4xl mx-auto my-12 px-4">
      <div className="relative bg-[#18120d] border-2 border-[#C9A227] rounded-2xl p-6 sm:p-10 shadow-2xl gold-border text-[#2F1B3A]">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A2C6B] border border-[#C9A227] text-xs text-[#B8860B] font-cinzel tracking-widest uppercase mb-2">
            <Feather className="w-4 h-4 text-[#C9A227]" />
            Birthday Wish Book
          </div>
          <h2 className="text-3xl sm:text-4xl font-display-vintage text-[#B8860B]">
            Leave a Note for Anni
          </h2>
          <p className="font-serif-vintage text-sm text-[#6B4C7A] italic mt-1">
            &ldquo;Write your heartfelt birthday wishes to preserve them in
            Anni&apos;s guest ledger.&rdquo;
          </p>
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#F8F1FF] border border-[#C9A227] rounded-xl p-5 sm:p-6 mb-10 shadow-inner space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your Name / Signature"
                className="w-full px-3.5 py-2.5 bg-[#1a130e] border border-[#C9A227] rounded text-sm text-[#2F1B3A] placeholder-[#7a6550] outline-none focus:border-[#B8860B] font-serif-vintage"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
                Wax Seal Color
              </label>
              <div className="flex gap-3 pt-1">
                {(["burgundy", "gold", "emerald"] as const).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSealColor(color)}
                    className={`flex-1 py-1.5 px-2 rounded text-xs font-cinzel capitalize border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      sealColor === color
                        ? "bg-[#4A2C6B] border-[#B8860B] text-[#B8860B] font-bold"
                        : "bg-[#140e09] border-[#3d2f21] text-[#a68a68]"
                    }`}
                  >
                    <span
                      className={`w-3 h-3 rounded-full bg-gradient-to-r ${sealColorMap[color]}`}
                    ></span>
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-cinzel text-[#C9A227] mb-1">
              Your Birthday Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your wishes, memories, or love for Anni..."
              rows={3}
              className="w-full px-3.5 py-2.5 bg-[#1a130e] border border-[#C9A227] rounded text-sm text-[#2F1B3A] placeholder-[#7a6550] outline-none focus:border-[#B8860B] font-serif-vintage leading-relaxed"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !message.trim()}
            className="w-full py-3 bg-gradient-to-r from-[#8b0000] via-[#a81c1c] to-[#6d0000] hover:from-[#a81c1c] hover:to-[#8b0000] text-[#2F1B3A] font-cinzel text-sm font-semibold rounded border border-[#B8860B] shadow cursor-pointer transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4 text-[#B8860B]" />
            {isSubmitting ? "Sealing Note..." : "Seal & Send Wish"}
          </button>
        </form>

        {/* Existing Wish Feed */}
        <div className="space-y-4">
          <h3 className="text-xl font-display-vintage text-[#B8860B] flex items-center gap-2 border-b border-[#3d2f21] pb-2">
            <MessageSquare className="w-4 h-4 text-[#C9A227]" />
            Wish Ledger ({wishes.length})
          </h3>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {wishes.map((w) => (
              <div
                key={w.id}
                className="vintage-parchment rounded-lg p-5 text-[#2c1f14] shadow border border-[#b89c72] relative"
              >
                {/* Wax Seal Badge on corner */}
                <div
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gradient-to-br border shadow flex items-center justify-center text-[10px] text-white font-cinzel font-bold"
                  style={{
                    backgroundImage:
                      w.sealColor === "gold"
                        ? "linear-gradient(135deg, #b8860b, #ffd700)"
                        : w.sealColor === "emerald"
                          ? "linear-gradient(135deg, #004d25, #008040)"
                          : "linear-gradient(135deg, #8b0000, #A83232)",
                  }}
                >
                  ♥
                </div>

                <div className="pr-10">
                  <h4 className="font-script text-2xl text-[#7a1818] font-bold">
                    {w.senderName}
                  </h4>
                  <p className="font-serif-vintage text-base text-[#3a291a] italic mt-1 leading-relaxed">
                    &ldquo;{w.message}&rdquo;
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-[#a88d68] flex items-center justify-between text-xs text-[#70563f]">
                  <span className="font-mono">{w.date}</span>
                  <button
                    onClick={() => handleLike(w.id, w.likes || 0)}
                    className="flex items-center gap-1.5 px-2.5 py-1 bg-[#e8d2b8] hover:bg-[#d8be9f] border border-[#a88d68] rounded text-[#7a1818] font-cinzel transition-colors cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 fill-[#7a1818]" />
                    <span>{w.likes || 0} Likes</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
