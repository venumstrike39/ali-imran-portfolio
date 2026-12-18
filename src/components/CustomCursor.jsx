"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const positionRef = useRef({ x: -100, y: -100 });
  const trailingRef = useRef({ x: -100, y: -100 });
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    setIsVisible(true);

    const onMouseMove = (e) => {
      positionRef.current = { x: e.clientX, y: e.clientY };

      const target = e.target;
      const isClickable =
        target.closest("button") ||
        target.closest("a") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("select") ||
        target.getAttribute("role") === "button";

      setIsPointer(!!isClickable);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    let frameId;
    const smoothFollow = () => {
      const pos = positionRef.current;
      const trail = trailingRef.current;
      trail.x += (pos.x - trail.x) * 0.22;
      trail.y += (pos.y - trail.y) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      }

      frameId = requestAnimationFrame(smoothFollow);
    };
    frameId = requestAnimationFrame(smoothFollow);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(frameId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`w-2 h-2 rounded-full bg-[#A8F542] shadow-[0_0_10px_#A8F542] ${
            isPointer ? "scale-150" : "scale-100"
          } transition-transform duration-200`}
        />
      </div>

      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-40 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`rounded-full border border-[#A8F542]/50 bg-[#A8F542]/5 transition-all duration-300 ease-out ${
            isPointer
              ? "w-12 h-12 scale-125 border-[#A8F542] shadow-[0_0_20px_rgba(168,245,66,0.3)]"
              : "w-8 h-8 scale-100"
          }`}
        />
      </div>
    </>
  );
}