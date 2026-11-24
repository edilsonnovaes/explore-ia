"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";

const Confetti = dynamic(() => import("react-confetti"), {
  ssr: false,
});

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);

  return () => mediaQuery.removeEventListener("change", onChange);
}

function getMotionPreference() {
  return !window.matchMedia(reducedMotionQuery).matches;
}

function getServerMotionPreference() {
  return false;
}

export default function ConfettiCelebration() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const isEnabled = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    getServerMotionPreference,
  );

  useEffect(() => {
    if (!isEnabled) {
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
