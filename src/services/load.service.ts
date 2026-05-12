import { REDIS } from "../utils/helper/index.js";

/**
 * Calculate system load based on:
 * - current user (active)
 * - queue size
 */
export const getSystemLoad = async (): Promise<number> => {
  const currentUser = await REDIS.get("currentUser");
  const queueLength = await REDIS.llen("queue");

  /**
   * Example formula:
   * 1 active user = 50 load
   * each queued user = 5 load
   */
  let load = 0;

  if (currentUser) load += 40;
  load += queueLength * 5;

  return Math.min(load, 100);
};
