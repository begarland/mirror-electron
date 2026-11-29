import { useEffect, useState } from "react";
import { festiveMessages, FestiveMessage } from "./holidays";

const ROTATE_MS = 15_000;

// One message at a time, rotating through today's festive lines
// (or just "Hello Beautiful Boy!" when no holiday is close).
export const useMessages = () => {
  const [tick, setTick] = useState(0);
  const [lines, setLines] = useState<FestiveMessage[]>(() => festiveMessages());

  useEffect(() => {
    const id = setInterval(() => {
      setLines(festiveMessages()); // picks up the new day at midnight
      setTick((t) => t + 1);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  const current = lines[tick % lines.length];
  return {
    messages: [{ message: current.message, special: !!current.special, createdAt: Date.now() }],
  };
};
