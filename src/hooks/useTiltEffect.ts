"use client";

import { useRef, useCallback } from "react";
import { useReducedMotion } from "./useReducedMotion";

interface TiltOptions {
  maxTilt?: number;
  perspective?: number;
  scale?: number;
}

export function useTiltEffect(options: TiltOptions = {}) {
  const { maxTilt = 6, perspective = 1000, scale = 1.02 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      const rotateX = (-mouseY / (rect.height / 2)) * maxTilt;
      const rotateY = (mouseX / (rect.width / 2)) * maxTilt;

      ref.current.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;
      ref.current.style.transition = "transform 0.1s linear";
    },
    [maxTilt, perspective, scale, prefersReducedMotion]
  );

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    ref.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    ref.current.style.transition =
      "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
  }, []);

  return { ref, handleMouseMove, handleMouseLeave };
}
