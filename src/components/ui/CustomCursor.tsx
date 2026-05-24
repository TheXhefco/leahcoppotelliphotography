"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [cursorState, setCursorState] = useState<
    "default" | "hover" | "view" | "drag"
  >("default");
  const [isVisible, setIsVisible] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);

  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const handleEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a, button, [role='button']") ||
        target.closest("[data-cursor='hover']")
      ) {
        setCursorState("hover");
      } else if (target.closest("[data-cursor='view']")) {
        setCursorState("view");
      } else if (target.closest("[data-cursor='drag']")) {
        setCursorState("drag");
      } else {
        setCursorState("default");
      }
    };

    const handleLeave = () => {
      setCursorState("default");
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleEnter, { passive: true });
    window.addEventListener("mouseout", handleLeave, { passive: true });

    document.body.classList.add("custom-cursor");

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleEnter);
      window.removeEventListener("mouseout", handleLeave);
      document.body.classList.remove("custom-cursor");
    };
  }, [rawX, rawY, dotX, dotY, prefersReducedMotion]);

  if (prefersReducedMotion || !isVisible) return null;

  const ringSize =
    cursorState === "hover"
      ? 44
      : cursorState === "view" || cursorState === "drag"
      ? 70
      : 32;

  const showLabel = cursorState === "view" || cursorState === "drag";

  return (
    <>
      {/* Outer ring */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{ x, y }}
      >
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            x: -ringSize / 2,
            y: -ringSize / 2,
            backgroundColor:
              cursorState === "hover" ? "#b07159" : "transparent",
            borderColor:
              cursorState === "hover"
                ? "#b07159"
                : "rgba(255,255,255,0.8)",
          }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-full border flex items-center justify-center"
        >
          {showLabel && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-[10px] font-semibold text-white uppercase tracking-widest leading-none"
            >
              {cursorState === "view" ? "View" : "Drag"}
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      {/* Inner dot */}
      <motion.div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: cursorState === "hover" ? 0 : 5,
            height: cursorState === "hover" ? 0 : 5,
          }}
          transition={{ duration: 0.2 }}
          className="rounded-full bg-clay"
        />
      </motion.div>
    </>
  );
}
