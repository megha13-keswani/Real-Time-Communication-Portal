import { useCallback } from "react";

export function useAnalytics() {
  const track = useCallback((event, meta = {}) => {
    console.log(`[Analytics] ${event}`, meta);
  }, []);
  return { track };
}