import { PROCESS_TIME } from "../config/config.js";
import { error, info, processing, success, warn } from "../library/Logging.js";
import { FAILURE, REDIS } from "../utils/helper/index.js";

let workerInterval: NodeJS.Timeout | null = null;

/**
 * Start Queue Worker
 * Runs every second to process next user
 */
export const StartQueueWorker = (): void => {
  if (workerInterval) {
    warn("⚠️ Worker is already running.");
    return;
  }

  info("🚀 Starting Queue Worker...");

  workerInterval = setInterval(async () => {
    try {
      /**
       * Check if someone is already being processed
       */
      const currentUser = await REDIS.get<string>("currentUser");

      // Someone is already inside → skip processing
      if (currentUser) {
        return;
      }

      /**
       * Get next user from queue
       */
      const nextUser = await REDIS.rpop<string>("queue");

      // No users in queue
      if (!nextUser) {
        return;
      }

      /**
       * Assign as current user
       */
      await REDIS.set("currentUser", nextUser);
      processing(`🚗 Processing user ${nextUser}...`);

      /**
       * Simulate processing time
       */
      setTimeout(async () => {
        try {
          success(`✅ Finished processing user ${nextUser}.`);

          /**
           * Clear current user
           */
          await REDIS.del("currentUser");
        } catch (err) {
          error(`❌ Error processing user ${nextUser}: ${err}`);
        }
      }, PROCESS_TIME);
    } catch (err) {
      error(`❌ Error starting queue worker: ${err}`);
    }
  });
};

/**
 * Stop Queue Worker
 */
export const stopQueueWorker = (): void => {
  if (workerInterval) {
    clearInterval(workerInterval);
    workerInterval = null;
    info("🛑 Queue Worker stopped.");
  }
};
