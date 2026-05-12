var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { FAILURE, REDIS, SUCCESS } from "../../utils/helper/index.js";
import HTTP from "../../constants/httpStatusCode.js";
import { Message } from "../../languages/englishMessages.js";
/**
 * GET QUEUE STATUS
 * Returns:
 * - position in queue
 * - if currently active
 */
const getQueueStatus = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userId = req.query.userId;
        if (!userId) {
            return FAILURE(res, "userId is required", {}, HTTP.BAD_REQUEST);
        }
        /**
         * Get current active user
         */
        const currentUser = yield REDIS.get("currentUser");
        /**
         * If user is currently active
         */
        if (currentUser === userId) {
            return SUCCESS(res, Message.queue.processing, {
                status: "ALLOWED",
                position: 0,
                totalQueue: 0,
            }, HTTP.SUCCESS);
        }
        /**
         * Get queue
         */
        const queue = yield REDIS.lrange("queue", 0, -1);
        const index = queue.indexOf(userId);
        /**
         * If user not found
         */
        if (index === -1) {
            return SUCCESS(res, Message.queue.notInQueue, {
                status: "NOT_FOUND",
                position: -1,
                totalQueue: 0,
            }, HTTP.SUCCESS);
        }
        /**
         * Return position (+1 because index starts from 0)
         */
        return SUCCESS(res, Message.queue.positionFetched, {
            status: "QUEUED",
            position: index + 1,
            totalQueue: queue.length,
        }, HTTP.SUCCESS);
    }
    catch (error) {
        return next(error);
    }
});
export default { getQueueStatus };
//# sourceMappingURL=queueStatus.controller.js.map