var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { PROCESS_TIME } from "../config/config.js";
import { error, info, processing, success, warn } from "../library/Logging.js";
import { FAILURE, REDIS } from "../utils/helper/index.js";
let workerInterval = null;
/**
 * Start Queue Worker
 * Runs every second to process next user
 */
export const StartQueueWorker = () => {
    if (workerInterval) {
        warn("⚠️ Worker is already running.");
        return;
    }
    info("🚀 Starting Queue Worker...");
    workerInterval = setInterval(() => __awaiter(void 0, void 0, void 0, function* () {
        try {
            /**
             * Check if someone is already being processed
             */
            const currentUser = yield REDIS.get("currentUser");
            // Someone is already inside → skip processing
            if (currentUser) {
                return;
            }
            /**
             * Get next user from queue
             */
            const nextUser = yield REDIS.rpop("queue");
            // No users in queue
            if (!nextUser) {
                return;
            }
            /**
             * Assign as current user
             */
            yield REDIS.set("currentUser", nextUser);
            processing(`🚗 Processing user ${nextUser}...`);
            /**
             * Simulate processing time
             */
            setTimeout(() => __awaiter(void 0, void 0, void 0, function* () {
                try {
                    success(`✅ Finished processing user ${nextUser}.`);
                    /**
                     * Clear current user
                     */
                    yield REDIS.del("currentUser");
                }
                catch (err) {
                    error(`❌ Error processing user ${nextUser}: ${err}`);
                }
            }), PROCESS_TIME);
        }
        catch (err) {
            error(`❌ Error starting queue worker: ${err}`);
        }
    }));
};
/**
 * Stop Queue Worker
 */
export const stopQueueWorker = () => {
    if (workerInterval) {
        clearInterval(workerInterval);
        workerInterval = null;
        info("🛑 Queue Worker stopped.");
    }
};
//# sourceMappingURL=queue.worker.js.map