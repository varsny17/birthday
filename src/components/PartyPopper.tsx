import React, { useEffect } from "react";
import confetti from "canvas-confetti";

interface PartyPopperProps {
  trigger: boolean;
}

export const PartyPopper: React.FC<PartyPopperProps> = ({ trigger }) => {
  useEffect(() => {
    if (!trigger) return;

    const colors = ["#C9A227", "#B8860B", "#6B3FA0", "#8A5BB5", "#f4ece1"];

    // Center burst — like the pop of a paper popper
    confetti({
      particleCount: 120,
      spread: 100,
      startVelocity: 45,
      origin: { x: 0.5, y: 0.3 },
      colors,
      shapes: ["square"],
      scalar: 1.1,
    });

    // Two side bursts, angled inward like streamers
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.6 },
      colors,
    });
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.6 },
      colors,
    });

    // Gentle trailing sparkle rain for a couple seconds
    const end = Date.now() + 2000;
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }
      confetti({
        particleCount: 3,
        startVelocity: 20,
        spread: 360,
        ticks: 60,
        origin: { x: Math.random(), y: Math.random() * 0.3 },
        colors,
        scalar: 0.7,
      });
    }, 150);

    return () => clearInterval(interval);
  }, [trigger]);

  return null;
};
