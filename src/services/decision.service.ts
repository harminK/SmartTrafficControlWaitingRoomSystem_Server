import type { Decision } from "../types/index.js";

/**
 * Decide user based on system load
 */
export const decideUser = (load: number): Decision => {
  if (load >= 90) return "BLOCK"; // system overloaded
  if (load >= 70) return "QUEUE"; // high load → queue
  return "ALLOW"; // normal load
};
