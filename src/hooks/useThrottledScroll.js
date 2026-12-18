"use client";

import { useEffect, useRef } from "react";

export function useThrottledScroll(onScroll, deps = []) {
  const ticking = useRef(false);
  const onScrollRef = useRef(onScroll);
  onScrollRef.current = onScroll;

  useEffect(() => {
    const run = () => {
      ticking.current = false;
      onScrollRef.current();
    };

    const handleScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(run);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, deps);
}