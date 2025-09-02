"use client";
import { useEffect, useState } from "react";

export default function useFlippingText(items, intervalMs = 2000) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(interval);
  }, [items.length, intervalMs]);

  return items[index];
}
