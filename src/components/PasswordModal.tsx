import React, { useState } from "react";
import {
  Lock,
  Key,
  AlertTriangle,
  HelpCircle,
  Eye,
  EyeOff,
  Sparkles,
  ShieldAlert,
} from "lucide-react";
import { VALID_PASSWORDS } from "../data/defaultData";

interface PasswordModalProps {
  onUnlock: () => void;
}

export const PasswordModal: React.FC<PasswordModalProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showHintModal, setShowHintModal] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = password.trim().toLowerCase();

    if (VALID_PASSWORDS.includes(cleaned)) {
      onUnlock();
    } else {
      setAttempts((prev) => prev + 1);
      setShowErrorPopup(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#4A2C6B] bg-opacity-95 p-4 sm:p-6 backdrop-blur-md">
      {/* Background Decorative Gold Filigree Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-48 h-48 rounded-full border border-[#C9A227] blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border border-[#C9A227] blur-xl"></div>
      </div>

      {/* Main Vintage Lock Box */}
      <div className="relative w-full max-w-md bg-[#EADCF8] border-2 border-[#C9A227] rounded-xl p-6 sm:p-8 shadow-2xl gold-border text-[#2F1B3A] text-center">
        {/* Top Wax Seal Badge */}
        <div className="mx-auto -mt-12 sm:-mt-14 mb-4 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#6B3FA0] via-[#8A5BB5] to-[#4A2C6B] border-2 border-[#B8860B] flex items-center justify-center shadow-lg transform hover:rotate-6 transition-transform cursor-pointer">
            <Lock className="w-8 h-8 text-white drop-shadow" />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4A2C6B] border border-[#C9A227] text-xs text-[#C9A227] font-cinzel tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
          ANNIS VINTAGE ARCHIVE
        </div>

        <h2 className="text-2xl sm:text-3xl font-display-vintage text-[#B8860B] tracking-wide mb-2">
          Sealed Birthday Wishes
        </h2>

        <p className="font-serif-vintage text-base text-[#6B4C7A] mb-6 italic leading-relaxed">
          &ldquo;Enter the secret passcode to break the wax seal and open
          Anni&apos;s birthday card.&rdquo;
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#6B4C7A]">
              <Key className="w-5 h-5" />
            </div>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter passcode"
              className="w-full pl-11 pr-12 py-3 bg-[#F8F1FF] border border-[#C9A227] focus:border-[#B8860B] focus:ring-1 focus:ring-[#B8860B] rounded-lg text-[#2F1B3A] placeholder-[#9A82AA] font-serif-vintage text-lg outline-none transition-all shadow-inner"
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#6B4C7A] hover:text-[#B8860B] transition-colors"
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-gradient-to-r from-[#6B3FA0] via-[#8A5BB5] to-[#4A2C6B]
 hover:from-[#8A5BB5] hover:to-[#6B3FA0]
 text-white font-cinzel text-sm sm:text-base font-semibold tracking-wider rounded-lg border border-[#B8860B] shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Key className="w-4 h-4 text-[#B8860B]" />
            UNLOCK VINTAGE CARD
          </button>
        </form>

        {/* Hints and helper links */}
        <div className="mt-5 pt-4 border-t border-[#C9A227] flex items-center justify-between text-xs text-[#6B4C7A]">
          <button
            onClick={() => setShowHintModal(true)}
            className="inline-flex items-center gap-1.5 hover:text-[#B8860B] transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-[#C9A227]" />
            Need a password hint?
          </button>
          <span className="font-serif-vintage italic text-[#8c745b]">
            Password:{" "}
            <strong className="text-[#C9A227] not-italic">270726</strong>
          </span>
        </div>
      </div>

      {/* ERROR POPUP MODAL (Triggers when incorrect password is entered) */}
      {showErrorPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-fade-in backdrop-blur-sm">
          <div className="relative w-full max-w-sm bg-[#2D1B40] border-2 border-[#A83232] rounded-xl p-6 text-center shadow-2xl gold-border transform scale-100 transition-all">
            <div className="mx-auto w-14 h-14 rounded-full bg-red-950/80 border border-[#A83232] flex items-center justify-center mb-3">
              <ShieldAlert className="w-8 h-8 text-red-500 animate-bounce" />
            </div>

            <h3 className="text-xl font-display-vintage text-red-400 font-semibold mb-2">
              Incorrect Password!
            </h3>

            <p className="font-serif-vintage text-[#6B4C7A] text-sm sm:text-base mb-4 leading-relaxed">
              &ldquo;The vintage lock remains sealed. Please enter the correct
              password to access Anni&apos;s birthday card.&rdquo;
            </p>

            <div className="bg-[#4A2C6B] border border-[#C9A227] p-3 rounded-lg text-xs font-mono text-[#B8860B] mb-5">
              💡 Hint: Try entering{" "}
              <strong className="text-white">270726</strong>{" "}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowErrorPopup(false);
                  setPassword("270726");
                }}
                className="flex-1 py-2.5 px-3 bg-[#4A2C6B] hover:bg-[#3d2b1f] border border-[#C9A227] text-[#C9A227] text-xs font-cinzel rounded-md transition-colors cursor-pointer"
              >
                Auto-fill &apos;270726&apos;
              </button>
              <button
                onClick={() => setShowErrorPopup(false)}
                className="flex-1 py-2.5 px-3 bg-[#A83232] hover:bg-[#C94A4A] text-white text-xs font-cinzel font-semibold rounded-md shadow transition-colors cursor-pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HINT MODAL */}
      {showHintModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-sm bg-[#2D1B40] border border-[#C9A227] rounded-xl p-6 text-center shadow-2xl gold-border">
            <div className="w-12 h-12 rounded-full bg-[#4A2C6B] border border-[#C9A227] mx-auto flex items-center justify-center mb-3">
              <HelpCircle className="w-6 h-6 text-[#B8860B]" />
            </div>

            <h3 className="text-lg font-display-vintage text-[#B8860B] mb-2">
              Password Clue for Anni
            </h3>

            <p className="font-serif-vintage text-[#6B4C7A] text-sm mb-4 leading-relaxed">
              The card is protected with love. You can use any of these valid
              passcodes:
            </p>

            <div className="space-y-1.5 text-xs text-left bg-[#F8F1FF] p-3 rounded border border-[#C9A227] text-[#B8860B] font-mono mb-5">
              <div>
                • <span className="text-[#2F1B3A]">today date month year</span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowHintModal(false);
                setPassword("270726");
              }}
              className="w-full py-2.5 bg-[#6B3FA0] hover:bg-[#8A5BB5] text-white font-cinzel text-xs rounded-md shadow transition-colors cursor-pointer"
            >
              Use &apos;270726&apos; & Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
