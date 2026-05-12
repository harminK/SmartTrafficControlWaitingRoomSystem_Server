var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { REDIS, SUCCESS } from "../../utils/helper/index.js";
import { getSystemLoad } from "../../services/load.service.js";
import HTTP from "../../constants/httpStatusCode.js";
import { Message } from "../../languages/englishMessages.js";
const getStats = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const queue = yield REDIS.lrange("queue", 0, -1);
        const blockedKeys = yield REDIS.keys("ban:*");
        // Optional: track total requests in Redis
        const totalRequests = (yield REDIS.get("metrics:totalRequests")) || 0;
        const serverLoad = yield getSystemLoad();
        // Extract user IDs from ban keys (format: "ban:userId")
        const blockedUsers = blockedKeys.map((key) => key.replace("ban:", ""));
        return SUCCESS(res, "", {
            totalRequests,
            queueSize: queue.length,
            queue,
            blockedUsers,
            blockedUsersCount: blockedKeys.length,
            serverLoad,
        }, HTTP.SUCCESS);
    }
    catch (err) {
        return next(err);
    }
});
/**
 * GET LOGS
 */
const getLogs = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const logs = yield REDIS.lrange("logs", 0, 20);
        const parsedLogs = logs.map((log) => {
            try {
                return JSON.parse(log);
            }
            catch (_a) {
                return log;
            }
        });
        return SUCCESS(res, "", parsedLogs, HTTP.SUCCESS);
    }
    catch (err) {
        return next(err);
    }
});
/**
 * CLEAR QUEUE
 */
const clearQueue = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield REDIS.del("queue");
        return SUCCESS(res, Message.queue.cleared, {}, HTTP.SUCCESS);
    }
    catch (err) {
        return next(err);
    }
});
/**
 * UNBAN ALL USERS
 */
const unbanAll = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const keys = yield REDIS.keys("ban:*");
        if (keys.length > 0) {
            yield REDIS.del(...keys);
        }
        return SUCCESS(res, Message.ban.unbanned, {}, HTTP.SUCCESS);
    }
    catch (err) {
        return next(err);
    }
});
export default { getStats, getLogs, clearQueue, unbanAll };
//# sourceMappingURL=userInformestion.controller.js.map