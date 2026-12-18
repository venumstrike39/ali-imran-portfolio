"use client";

import { useEffect, useState } from "react";

/** Mount children only after the browser is idle (keeps first paint light). */
export function useDeferredMount(timeoutMs = 2200) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const enable = () => setReady(true);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(enable, { timeout: timeoutMs });
      return () => window.cancelIdleCallback(id);
    }

    const timer = window.setTimeout(enable, Math.min(timeoutMs, 1200));
    return () => window.clearTimeout(timer);
  }, [timeoutMs]);

  return ready;
}