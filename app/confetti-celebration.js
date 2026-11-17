"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), {
  ssr: false,
});

export default function ConfettiCelebration() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsEnabled(!mediaQuery.matches);

    function updatePreference() {
      setIsEnabled(!mediaQuery.matches);
    }

    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!isEnabled) {
      setDimensions({ width: 0, height: 0 });
      return;
    }

    let animationFrame;

    function updateDimensions() {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        setDimensions({ width: window.innerWidth, height: window.innerHeight });
      });
    }

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", updateDimensions);
    };
  }, [isEnabled]);

  if (!isEnabled || !dimensions.width || !dimensions.height) {
    return null;
  }

  return (
    <div className="confetti" aria-hidden="true">
      <Confetti
        width={dimensions.width}
        height={dimensions.height}
        numberOfPieces={120}
        recycle={false}
      />
    </div>
  );
}
